export type SleepTimerOption = 15 | 30 | 45 | 60 | 'end_of_song' | null;

export type SleepTimerCallback = (remainingSeconds: number) => void;

export class SleepTimer {
  private timerId: any = null;
  private remainingSeconds: number = 0;
  private selectedOption: SleepTimerOption = null;
  private onTickCallbacks: Set<SleepTimerCallback> = new Set();
  private onExpireCallbacks: Set<() => void> = new Set();

  public setTimer(option: SleepTimerOption) {
    this.clearTimer();
    this.selectedOption = option;

    if (!option) return;

    if (typeof option === 'number') {
      this.remainingSeconds = option * 60;
      this.timerId = setInterval(() => {
        this.remainingSeconds--;
        this.notifyTick();
        if (this.remainingSeconds <= 0) {
          this.triggerExpire();
        }
      }, 1000);
    }
  }

  public handleTrackEnd() {
    if (this.selectedOption === 'end_of_song') {
      this.triggerExpire();
    }
  }

  public clearTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.remainingSeconds = 0;
    this.selectedOption = null;
    this.notifyTick();
  }

  public getRemainingSeconds(): number {
    return this.remainingSeconds;
  }

  public getSelectedOption(): SleepTimerOption {
    return this.selectedOption;
  }

  public onTick(cb: SleepTimerCallback): () => void {
    this.onTickCallbacks.add(cb);
    cb(this.remainingSeconds);
    return () => this.onTickCallbacks.delete(cb);
  }

  public onExpire(cb: () => void): () => void {
    this.onExpireCallbacks.add(cb);
    return () => this.onExpireCallbacks.delete(cb);
  }

  private notifyTick() {
    this.onTickCallbacks.forEach((cb) => cb(this.remainingSeconds));
  }

  private triggerExpire() {
    this.clearTimer();
    this.onExpireCallbacks.forEach((cb) => cb());
  }
}

export const sleepTimer = new SleepTimer();
