using ChatBotApi.Models;

namespace ChatBotApi.Interfaces;

public interface IConfigService
{
    Task<AIConfig?> GetConfigAsync();
    Task SaveConfigAsync(AIConfig config);
    Task<bool> ValidateConfigAsync(AIConfig config);
    event EventHandler<AIConfig>? ConfigChanged;
}
