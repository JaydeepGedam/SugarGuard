import { Key, Settings } from 'lucide-react';

export function ApiKeyPrompt() {
  return (
    <div className="flex flex-col items-center justify-center py-12 lg:py-16 px-6 text-center space-y-4">
      <div className="p-4 rounded-full bg-muted">
        <Key className="h-10 w-10 lg:h-12 lg:w-12 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg lg:text-xl font-semibold text-foreground">
          API Key Required
        </h3>
        <p className="text-sm lg:text-base text-muted-foreground max-w-xs">
          To analyze ingredients, please add your OpenAI API key in the settings.
        </p>
      </div>
      <div className="flex items-center gap-2 text-primary text-sm">
        <Settings className="h-4 w-4" />
        <span>Click the settings icon in the header</span>
      </div>
    </div>
  );
}
