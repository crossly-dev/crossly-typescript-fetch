import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceBanRequest {
  sub: string;
  reason: string;
  duration?: any | null;
  displayReason?: string;
  applyToAlts?: boolean;
}

export function CreateWorldExperienceBanRequestFromJSON(json: any): CreateWorldExperienceBanRequest {
  return CreateWorldExperienceBanRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceBanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceBanRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sub': json['sub'],
    'reason': json['reason'],
    'duration': !exists(json, 'duration') ? undefined : json['duration'],
    'displayReason': !exists(json, 'displayReason') ? undefined : json['displayReason'],
    'applyToAlts': !exists(json, 'applyToAlts') ? undefined : json['applyToAlts'],
  };
}

export function CreateWorldExperienceBanRequestToJSON(value?: CreateWorldExperienceBanRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sub': value.sub,
    'reason': value.reason,
    'duration': value.duration,
    'displayReason': value.displayReason,
    'applyToAlts': value.applyToAlts,
  };
}

