using System.Collections.Concurrent;
using ChatBotApi.Interfaces;
using ChatBotApi.Models;
using Microsoft.SemanticKernel;

namespace ChatBotApi.Factories;

public class ChatClientFactory : IChatClientFactory
{
    private readonly ConcurrentDictionary<string, Kernel> _kernels = new();
    private readonly ILogger<ChatClientFactory> _logger;

    public ChatClientFactory(ILogger<ChatClientFactory> logger)
    {
        _logger = logger;
    }

    public Task<Kernel> GetKernelAsync(AIConfig config)
    {
        if (config == null)
        {
            throw new ArgumentNullException(nameof(config));
        }

        var cacheKey = GetCacheKey(config);
        
        if (_kernels.TryGetValue(cacheKey, out var cachedKernel))
        {
            _logger.LogDebug("Retornando kernel em cache para provider: {Provider}", config.Provider);
            return Task.FromResult(cachedKernel);
        }

        _logger.LogInformation("Criando novo kernel para provider: {Provider}, modelo: {Model}", config.Provider, config.Model);

        var kernel = CreateKernel(config);
        _kernels.TryAdd(cacheKey, kernel);

        return Task.FromResult(kernel);
    }

    public void InvalidateCache()
    {
        _logger.LogInformation("Invalidando cache de kernels");
        _kernels.Clear();
    }

    private Kernel CreateKernel(AIConfig config)
    {
        var provider = config.Provider.ToLowerInvariant();

        var builder = Kernel.CreateBuilder();

        switch (provider)
        {
            case "openai":
                builder.AddOpenAIChatCompletion(
                    modelId: config.Model,
                    apiKey: config.ApiKey);
                break;

            case "azure":
                builder.AddAzureOpenAIChatCompletion(
                    deploymentName: config.Model,
                    endpoint: config.Endpoint,
                    apiKey: config.ApiKey);
                break;

            case "ollama":
#pragma warning disable SKEXP0070 // Ollama é experimental
                builder.AddOllamaChatCompletion(
                    modelId: config.Model,
                    endpoint: new Uri(config.Endpoint));
#pragma warning restore SKEXP0070
                break;

            default:
                throw new NotSupportedException($"Provider '{config.Provider}' não é suportado");
        }

        return builder.Build();
    }

    private string GetCacheKey(AIConfig config)
    {
        return $"{config.Provider}:{config.Model}:{config.Endpoint}";
    }
}
