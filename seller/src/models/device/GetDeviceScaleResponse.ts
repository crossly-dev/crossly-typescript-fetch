import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceScaleResponseOneOfRaw,
  GetDeviceScaleResponseOneOfRawFromJSON,
  GetDeviceScaleResponseOneOfRawFromJSONTyped,
  GetDeviceScaleResponseOneOfRawToJSON,
} from './GetDeviceScaleResponseOneOfRaw.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'stable': !exists(json, 'stable') ? undefined : json['stable'],
    'raw': !exists(json, 'raw') ? undefined : GetDeviceScaleResponseOneOfRawFromJSON(json['raw']),
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function GetDeviceScaleResponseToJSON(value?: GetDeviceScaleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'weightOz': value.weightOz,
    'stable': value.stable,
    'raw': GetDeviceScaleResponseOneOfRawToJSON(value.raw),
    'reason': value.reason,
    'message': value.message,
  };
}

