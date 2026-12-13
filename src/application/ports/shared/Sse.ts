export type SseDisconnect = () => void;

export interface SseCallbacks<TDto> {
  onMessage: (dto: TDto) => void;
  onError: (error: Error) => void;
}
