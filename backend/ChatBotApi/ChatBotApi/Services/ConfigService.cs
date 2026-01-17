using System.Text.Json;
using ChatBotApi.Interfaces;
using ChatBotApi.Models;

namespace ChatBotApi.Services;

public class ConfigService : IConfigService
{
    private readonly string _configFilePath;
    private AIConfig? _cachedConfig;
    private readonly ILogger<ConfigService> _logger;

    public event EventHandler<AIConfig>? ConfigChanged;

    public ConfigService(ILogger<ConfigService> logger, IWebHostEnvironment env)
    {
        _logger = logger;
        var dataDir = Path.Combine(env.ContentRootPath, "data");
        Directory.CreateDirectory(dataDir);
        _configFilePath = Path.Combine(dataDir, "ai-config.json");
    }

    public async Task<AIConfig?> GetConfigAsync()
    {
        if (_cachedConfig != null)
        {
            return _cachedConfig;
        }

        if (!File.Exists(_configFilePath))
        {
            _logger.LogInformation("Arquivo de configuração dinâmica não encontrado. Usando configuração padrão.");
            return null;
        }

        try
        {
            var json = await File.ReadAllTextAsync(_configFilePath);
            _cachedConfig = JsonSerializer.Deserialize<AIConfig>(json);
            return _cachedConfig;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao carregar configuração dinâmica");
            return null;
        }
    }

    public async Task SaveConfigAsync(AIConfig config)
    {
        if (config == null)
        {
            throw new ArgumentNullException(nameof(config));
        }

        if (!await ValidateConfigAsync(config))
        {
            throw new InvalidOperationException("Configuração inválida");
        }

        try
        {
            var json = JsonSerializer.Serialize(config, new JsonSerializerOptions
            {
                WriteIndented = true
            });

            await File.WriteAllTextAsync(_configFilePath, json);
            _cachedConfig = config;

            _logger.LogInformation("Configuração salva com sucesso. Provider: {Provider}", config.Provider);

            ConfigChanged?.Invoke(this, config);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao salvar configuração");
            throw;
        }
    }

    public Task<bool> ValidateConfigAsync(AIConfig config)
    {
        if (config == null)
        {
            return Task.FromResult(false);
        }

        if (string.IsNullOrWhiteSpace(config.Provider))
        {
            return Task.FromResult(false);
        }

        var provider = config.Provider.ToLowerInvariant();
        if (provider != "openai" && provider != "azure" && provider != "ollama")
        {
            return Task.FromResult(false);
        }

        if (string.IsNullOrWhiteSpace(config.Model))
        {
            return Task.FromResult(false);
        }

        if (provider == "ollama")
        {
            if (string.IsNullOrWhiteSpace(config.Endpoint))
            {
                return Task.FromResult(false);
            }
            return Task.FromResult(true);
        }

        if (string.IsNullOrWhiteSpace(config.ApiKey))
        {
            return Task.FromResult(false);
        }

        if (provider == "azure" && string.IsNullOrWhiteSpace(config.Endpoint))
        {
            return Task.FromResult(false);
        }

        return Task.FromResult(true);
    }
}
