using ChatBotApi.Interfaces;
using ChatBotApi.Models;
using Microsoft.AspNetCore.Mvc;

namespace ChatBotApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ConfigController : ControllerBase
{
    private readonly IConfigService _configService;
    private readonly IChatClientFactory _chatClientFactory;
    private readonly ILogger<ConfigController> _logger;

    public ConfigController(
        IConfigService configService,
        IChatClientFactory chatClientFactory,
        ILogger<ConfigController> logger)
    {
        _configService = configService;
        _chatClientFactory = chatClientFactory;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetConfig()
    {
        var config = await _configService.GetConfigAsync();
        
        if (config == null)
        {
            return NotFound(new { message = "Configuração não encontrada" });
        }

        return Ok(config);
    }

    [HttpPost]
    public async Task<IActionResult> SaveConfig([FromBody] AIConfig config)
    {
        if (config == null)
        {
            return BadRequest(new { message = "Configuração é obrigatória" });
        }

        if (!await _configService.ValidateConfigAsync(config))
        {
            return BadRequest(new { message = "Configuração inválida. Verifique os campos obrigatórios." });
        }

        try
        {
            await _configService.SaveConfigAsync(config);
            
            _chatClientFactory.InvalidateCache();
            
            _logger.LogInformation("Configuração salva e cache invalidado. Provider: {Provider}", config.Provider);

            return Ok(new { message = "Configuração salva com sucesso" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao salvar configuração");
            return StatusCode(500, new { message = "Erro ao salvar configuração", error = ex.Message });
        }
    }
}
