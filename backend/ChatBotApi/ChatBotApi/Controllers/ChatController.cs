using ChatBotApi.Interfaces;
using ChatBotApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.SemanticKernel.ChatCompletion;
using System.Text;
using System.Text.Json;

namespace ChatBotApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly IChatClientFactory _chatClientFactory;
    private readonly IConfigService _configService;
    private readonly IChatHistoryService _chatHistoryService;
    private readonly ILogger<ChatController> _logger;

    public ChatController(
        IChatClientFactory chatClientFactory,
        IConfigService configService,
        IChatHistoryService chatHistoryService,
        ILogger<ChatController> logger)
    {
        _chatClientFactory = chatClientFactory;
        _configService = configService;
        _chatHistoryService = chatHistoryService;
        _logger = logger;
    }

    [HttpPost]
    public async Task<IActionResult> Chat([FromBody] ChatRequest request, CancellationToken cancellationToken)
    {
        if (request == null || request.Messages == null || request.Messages.Count == 0)
        {
            return BadRequest(new { message = "Mensagens são obrigatórias" });
        }

        var config = request.Config ?? await _configService.GetConfigAsync();
        
        if (config == null)
        {
            return BadRequest(new { message = "Configuração de IA não encontrada" });
        }

        if (!await _configService.ValidateConfigAsync(config))
        {
            return BadRequest(new { message = "Configuração de IA inválida" });
        }

        try
        {
            var kernel = await _chatClientFactory.GetKernelAsync(config);
            var chatCompletionService = kernel.GetRequiredService<IChatCompletionService>();

            var chatHistory = new ChatHistory();
            
            foreach (var msg in request.Messages)
            {
                var role = msg.Role.ToLowerInvariant() switch
                {
                    "user" => AuthorRole.User,
                    "assistant" => AuthorRole.Assistant,
                    "system" => AuthorRole.System,
                    _ => AuthorRole.User
                };
                chatHistory.AddMessage(role, msg.Content);
            }

            Response.ContentType = "text/event-stream";
            Response.Headers["Cache-Control"] = "no-cache";
            Response.Headers["Connection"] = "keep-alive";

            var jsonOptions = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
                WriteIndented = false
            };

            var fullResponse = new StringBuilder();

            await foreach (var chunk in chatCompletionService.GetStreamingChatMessageContentsAsync(
                chatHistory,
                cancellationToken: cancellationToken))
            {
                if (cancellationToken.IsCancellationRequested)
                    break;
                
                var content = chunk.Content ?? string.Empty;
                fullResponse.Append(content);

                var streamChunk = new StreamChunk
                {
                    Content = content,
                    Done = false
                };

                var json = JsonSerializer.Serialize(streamChunk, jsonOptions);
                var data = $"data: {json}\n\n";
                var bytes = Encoding.UTF8.GetBytes(data);
                
                await Response.Body.WriteAsync(bytes, cancellationToken);
                await Response.Body.FlushAsync(cancellationToken);
            }

            var finalChunk = new StreamChunk { Content = string.Empty, Done = true };
            var finalJson = JsonSerializer.Serialize(finalChunk, jsonOptions);
            var finalData = $"data: {finalJson}\n\n";
            var finalBytes = Encoding.UTF8.GetBytes(finalData);
            
            await Response.Body.WriteAsync(finalBytes, cancellationToken);
            await Response.Body.FlushAsync(cancellationToken);

            var doneBytes = Encoding.UTF8.GetBytes("data: [DONE]\n\n");
            await Response.Body.WriteAsync(doneBytes, cancellationToken);
            await Response.Body.FlushAsync(cancellationToken);

            // Salva ou atualiza a conversa no histórico
            var allMessages = new List<ChatMessage>(request.Messages);
            allMessages.Add(new ChatMessage
            {
                Role = "assistant",
                Content = fullResponse.ToString()
            });

            if (!string.IsNullOrEmpty(request.ChatId))
            {
                // Atualiza sessão existente
                await _chatHistoryService.UpdateSessionAsync(request.ChatId, allMessages);
            }
            else
            {
                // Cria nova sessão se não foi fornecido chatId
                var newSession = await _chatHistoryService.CreateSessionAsync();
                await _chatHistoryService.UpdateSessionAsync(newSession.Id, allMessages);
            }

            return new EmptyResult();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao processar chat");
            return StatusCode(500, new { message = "Erro ao processar mensagem", error = ex.Message });
        }
    }

    [HttpPost("session")]
    public async Task<IActionResult> CreateSession()
    {
        try
        {
            var session = await _chatHistoryService.CreateSessionAsync();
            return Ok(new
            {
                id = session.Id,
                title = session.Title,
                createdAt = session.CreatedAt,
                updatedAt = session.UpdatedAt
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao criar sessão");
            return StatusCode(500, new { message = "Erro ao criar sessão", error = ex.Message });
        }
    }

    [HttpGet("history")]
    public async Task<IActionResult> GetHistory()
    {
        try
        {
            var sessions = await _chatHistoryService.GetAllSessionsAsync();
            return Ok(sessions.Select(s => new
            {
                id = s.Id,
                title = s.Title,
                timestamp = s.UpdatedAt,
                messageCount = s.MessageCount
            }));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao obter histórico");
            return StatusCode(500, new { message = "Erro ao obter histórico", error = ex.Message });
        }
    }

    [HttpGet("history/search")]
    public async Task<IActionResult> SearchHistory([FromQuery] string? q)
    {
        try
        {
            var query = q ?? string.Empty;
            var sessions = await _chatHistoryService.SearchSessionsAsync(query);
            return Ok(sessions.Select(s => new
            {
                id = s.Id,
                title = s.Title,
                timestamp = s.UpdatedAt,
                messageCount = s.MessageCount
            }));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao buscar histórico");
            return StatusCode(500, new { message = "Erro ao buscar histórico", error = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetChat(string id)
    {
        try
        {
            var session = await _chatHistoryService.GetSessionAsync(id);
            if (session == null)
            {
                return NotFound(new { message = "Conversa não encontrada" });
            }

            return Ok(new
            {
                id = session.Id,
                title = session.Title,
                createdAt = session.CreatedAt,
                updatedAt = session.UpdatedAt,
                messages = session.Messages.Select(m => new
                {
                    role = m.Role,
                    content = m.Content
                })
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao obter conversa");
            return StatusCode(500, new { message = "Erro ao obter conversa", error = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteChat(string id)
    {
        try
        {
            var deleted = await _chatHistoryService.DeleteSessionAsync(id);
            if (!deleted)
            {
                return NotFound(new { message = "Conversa não encontrada" });
            }

            return Ok(new { message = "Conversa deletada com sucesso" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao deletar conversa");
            return StatusCode(500, new { message = "Erro ao deletar conversa", error = ex.Message });
        }
    }
}
