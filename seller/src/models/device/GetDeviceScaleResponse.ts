import { exists } from '../../runtime.ts';
import { GetDeviceScaleResponseOneOfRaw, GetDeviceScaleResponseOneOfRawFromJSON, GetDeviceScaleResponseOneOfRawToJSON } from './GetDeviceScaleResponseOneOfRaw.ts';
export interface GetDeviceScaleResponse {
	ok: boolean;
	weightOz?: number;
	stable?: boolean;
	raw?: GetDeviceScaleResponseOneOfRaw;
	reason?: GetDeviceScaleResponseReasonEnum;
	message?: string;
}
export enum GetDeviceScaleResponseReasonEnum {
	Failed = 'failed',
	Timeout = 'timeout',
	NoAgent = 'no_agent',
	Offline = 'offline',
	NotCapable = 'not_capable'
}
export function GetDeviceScaleResponseFromJSON(json: any): GetDeviceScaleResponse {
	return GetDeviceScaleResponseFromJSONTyped(json, false);
}
export function GetDeviceScaleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceScaleResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'weightOz': json['weightOz'] ?? undefined,
		'stable': json['stable'] ?? undefined,
		'raw': !exists(json, 'raw') ? undefined : GetDeviceScaleResponseOneOfRawFromJSON(json['raw']),
		'reason': json['reason'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function GetDeviceScaleResponseToJSON(value?: GetDeviceScaleResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'weightOz': value.weightOz,
		'stable': value.stable,
		'raw': GetDeviceScaleResponseOneOfRawToJSON(value.raw),
		'reason': value.reason,
		'message': value.message,
	};
}
