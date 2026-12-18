import { computed, Service, signal, } from '@angular/core';
import { ProfileResponse, UpdateProfileRequest } from '@mercatura/models';

@Service()
export class ProfileStateService {
    private readonly _data = signal<ProfileResponse | null>(null);
    private readonly _saving = signal<boolean>(false);
    private readonly _success = signal<boolean>(false);
    private readonly _error = signal<string | null>(null); 

    // ---- Public readonly signals ------------------------
    readonly data = computed<ProfileResponse | null>(() => this._data());
    readonly saving = computed<boolean>(() => this._saving());
    readonly success = computed<boolean>(() => this._success());
    readonly error = computed<string | null>(() => this._error()); 

    // ---- Save callback - set by layout ------------------------
    private _saveFn?: (playload: UpdateProfileRequest) => void;

    setData(data: ProfileResponse): void {
        this._data.set(data);
    }

    setSaving(value: boolean): void {
        this._saving.set(value);
    }

    setSuccess(value: boolean): void {
        this._success.set(value);
    }

    setError(value: string | null): void {
        this._error.set(value);
    }

    registerSaveFn(fn: (playload: UpdateProfileRequest) => void): void {
        this._saveFn = fn;
    }

    save(playload: UpdateProfileRequest): void {
        this._saveFn?.(playload);
    }
}
