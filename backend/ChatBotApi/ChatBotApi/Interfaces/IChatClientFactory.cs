using Microsoft.SemanticKernel;

namespace ChatBotApi.Interfaces;

public interface IChatClientFactory
{
    Task<Kernel> GetKernelAsync(Models.AIConfig config);
    void InvalidateCache();
}
