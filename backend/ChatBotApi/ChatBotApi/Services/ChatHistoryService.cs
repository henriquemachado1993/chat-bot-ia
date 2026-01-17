using System.Text.Json;
using ChatBotApi.Interfaces;
using ChatBotApi.Models;

namespace ChatBotApi.Services;

public class ChatHistoryService : IChatHistoryService
{
    private readonly string _historyFilePath;
    private readonly ILogger<ChatHistoryService> _logger;
    private readonly IWebHostEnvironment _env;
    private Dictionary<string, ChatSession>? _cachedSessions;

    public ChatHistoryService(ILogger<ChatHistoryService> logger, IWebHostEnvironment env)
    {
        _logger = logger;
        _env = env;
        var dataDir = Path.Combine(env.ContentRootPath, "data");
        Directory.CreateDirectory(dataDir);
        _historyFilePath = Path.Combine(dataDir, "chat-history.json");
    }

    private async Task<Dictionary<string, ChatSession>> LoadSessionsAsync()
    {
        if (_cachedSessions != null)
        {
            return _cachedSessions;
        }

        if (!File.Exists(_historyFilePath))
        {
            _cachedSessions = new Dictionary<string, ChatSession>();
            return _cachedSessions;
        }

        try
        {
            var json = await File.ReadAllTextAsync(_historyFilePath);
            var sessions = JsonSerializer.Deserialize<List<ChatSession>>(json) ?? new List<ChatSession>();
            _cachedSessions = sessions.ToDictionary(s => s.Id, s => s);
            return _cachedSessions;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao carregar histórico de conversas");
            _cachedSessions = new Dictionary<string, ChatSession>();
            return _cachedSessions;
        }
    }

    private async Task SaveSessionsAsync()
    {
        if (_cachedSessions == null)
        {
            return;
        }

        try
        {
            var sessions = _cachedSessions.Values.ToList();
            var json = JsonSerializer.Serialize(sessions, new JsonSerializerOptions
            {
                WriteIndented = true
            });

            await File.WriteAllTextAsync(_historyFilePath, json);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao salvar histórico de conversas");
            throw;
        }
    }

    public async Task<List<ChatSession>> GetAllSessionsAsync()
    {
        var sessions = await LoadSessionsAsync();
        return sessions.Values
            .OrderByDescending(s => s.UpdatedAt)
            .ToList();
    }

    public async Task<ChatSession?> GetSessionAsync(string id)
    {
        var sessions = await LoadSessionsAsync();
        return sessions.TryGetValue(id, out var session) ? session : null;
    }

    public async Task<ChatSession> CreateSessionAsync(string? title = null)
    {
        var sessions = await LoadSessionsAsync();
        
        var session = new ChatSession
        {
            Id = Guid.NewGuid().ToString(),
            Title = title ?? "Nova conversa",
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow,
            Messages = new List<ChatMessage>()
        };

        sessions[session.Id] = session;
        await SaveSessionsAsync();

        _logger.LogInformation("Nova sessão criada: {SessionId}", session.Id);
        return session;
    }

    public async Task<ChatSession> UpdateSessionAsync(string id, List<ChatMessage> messages, string? title = null)
    {
        var sessions = await LoadSessionsAsync();
        
        if (!sessions.TryGetValue(id, out var session))
        {
            throw new KeyNotFoundException($"Sessão {id} não encontrada");
        }

        session.Messages = messages;
        session.UpdatedAt = DateTime.UtcNow;

        if (string.IsNullOrWhiteSpace(title) && messages.Count > 0)
        {
            var firstUserMessage = messages.FirstOrDefault(m => m.Role.ToLowerInvariant() == "user");
            if (firstUserMessage != null && !string.IsNullOrWhiteSpace(firstUserMessage.Content))
            {
                var words = firstUserMessage.Content.Split(' ', StringSplitOptions.RemoveEmptyEntries);
                session.Title = string.Join(" ", words.Take(8));
                if (words.Length > 8)
                {
                    session.Title += "...";
                }
            }
        }
        else if (!string.IsNullOrWhiteSpace(title))
        {
            session.Title = title;
        }

        await SaveSessionsAsync();

        _logger.LogInformation("Sessão atualizada: {SessionId}", session.Id);
        return session;
    }

    public async Task<bool> DeleteSessionAsync(string id)
    {
        var sessions = await LoadSessionsAsync();
        
        if (!sessions.Remove(id))
        {
            return false;
        }

        await SaveSessionsAsync();
        _logger.LogInformation("Sessão deletada: {SessionId}", id);
        return true;
    }

    public Task<string> GenerateTitleAsync(List<ChatMessage> messages)
    {
        var firstUserMessage = messages.FirstOrDefault(m => m.Role.ToLowerInvariant() == "user");
        if (firstUserMessage != null && !string.IsNullOrWhiteSpace(firstUserMessage.Content))
        {
            var words = firstUserMessage.Content.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            var title = string.Join(" ", words.Take(8));
            if (words.Length > 8)
            {
                title += "...";
            }
            return Task.FromResult(title);
        }

        return Task.FromResult("Nova conversa");
    }

    public async Task<List<ChatSession>> SearchSessionsAsync(string query)
    {
        if (string.IsNullOrWhiteSpace(query))
        {
            return await GetAllSessionsAsync();
        }

        var sessions = await LoadSessionsAsync();
        var queryLower = query.ToLowerInvariant().Trim();

        var results = sessions.Values
            .Where(session =>
            {
                if (session.Title != null && session.Title.ToLowerInvariant().Contains(queryLower))
                {
                    return true;
                }

                if (session.Messages != null)
                {
                    return session.Messages.Any(msg =>
                        msg.Content != null && msg.Content.ToLowerInvariant().Contains(queryLower)
                    );
                }

                return false;
            })
            .OrderByDescending(s => s.UpdatedAt)
            .ToList();

        return results;
    }
}
