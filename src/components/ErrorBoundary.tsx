import { Component, ReactNode, ErrorInfo } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import {
  isChunkLoadError,
  canTriggerChunkReload,
  triggerCleanChunkReload,
  purgeStalePwaCaches
} from "../lib/lazyWithRetry";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  props: Props;
  state: State;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error caught by ErrorBoundary:", error, errorInfo);
    if (isChunkLoadError(error) && canTriggerChunkReload()) {
      triggerCleanChunkReload();
    }
  }

  handleReload = () => {
    void purgeStalePwaCaches().finally(() => {
      window.location.reload();
    });
  };

  handleClearCache = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (_) {}
    void purgeStalePwaCaches().finally(() => {
      window.location.reload();
    });
  };

  render() {
    if (this.state.hasError) {
      const chunkErr = isChunkLoadError(this.state.error);
      return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md w-full bg-neutral-900 border border-red-500/30 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="w-12 h-12 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">
                {chunkErr ? "Updating App Components" : "Application Recovery"}
              </h2>
              <p className="text-xs text-gray-400">
                {chunkErr
                  ? "A newer version of Movie Arena was deployed. Tap Refresh below to load the latest components."
                  : "A temporary runtime issue occurred while loading media components."}
              </p>
            </div>

            {this.state.error?.message && (
              <div className="bg-black/60 p-3 rounded-lg border border-red-500/20 text-[11px] font-mono text-red-300 text-left overflow-x-auto max-h-32">
                {this.state.error.message}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                onClick={this.handleReload}
                className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reload App</span>
              </button>
              
              <button
                onClick={this.handleClearCache}
                className="flex-1 py-2.5 px-4 bg-zinc-800 hover:bg-zinc-700 text-gray-300 font-bold text-xs rounded-xl border border-white/10 transition-all cursor-pointer"
              >
                <span>Reset Local Cache</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
