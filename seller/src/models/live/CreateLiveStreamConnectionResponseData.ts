import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLiveStreamConnectionResponseDataCapabilities,
  CreateLiveStreamConnectionResponseDataCapabilitiesFromJSON,
  CreateLiveStreamConnectionResponseDataCapabilitiesFromJSONTyped,
  CreateLiveStreamConnectionResponseDataCapabilitiesToJSON,
} from './CreateLiveStreamConnectionResponseDataCapabilities.ts';

export interface CreateLiveStreamConnectionResponseData {
  configured: boolean;
  provider: CreateLiveStreamConnectionResponseDataProviderEnum;
  capabilities: CreateLiveStreamConnectionResponseDataCapabilities;
  reason?: string | null;
  ingestUrl?: string | null;
  ingestKey?: string | null;
  ingestSrtUrl?: string | null;
  playbackUrl?: string | null;
  /**
   * WHIP endpoint for publishing from a browser; null when the ingest has none.
   */
  whipUrl?: string | null;
}

export enum CreateLiveStreamConnectionResponseDataProviderEnum {
  None = 'none',
  Cloudflare = 'cloudflare',
  Mediamtx = 'mediamtx'
}

export function CreateLiveStreamConnectionResponseDataFromJSON(json: any): CreateLiveStreamConnectionResponseData {
  return CreateLiveStreamConnectionResponseDataFromJSONTyped(json, false);
}

export function CreateLiveStreamConnectionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamConnectionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'configured': json['configured'],
    'provider': json['provider'],
    'capabilities': CreateLiveStreamConnectionResponseDataCapabilitiesFromJSON(json['capabilities']),
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'ingestUrl': !exists(json, 'ingestUrl') ? undefined : json['ingestUrl'],
    'ingestKey': !exists(json, 'ingestKey') ? undefined : json['ingestKey'],
    'ingestSrtUrl': !exists(json, 'ingestSrtUrl') ? undefined : json['ingestSrtUrl'],
    'playbackUrl': !exists(json, 'playbackUrl') ? undefined : json['playbackUrl'],
    'whipUrl': !exists(json, 'whipUrl') ? undefined : json['whipUrl'],
  };
}

export function CreateLiveStreamConnectionResponseDataToJSON(value?: CreateLiveStreamConnectionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'configured': value.configured,
    'provider': value.provider,
    'capabilities': CreateLiveStreamConnectionResponseDataCapabilitiesToJSON(value.capabilities),
    'reason': value.reason,
    'ingestUrl': value.ingestUrl,
    'ingestKey': value.ingestKey,
    'ingestSrtUrl': value.ingestSrtUrl,
    'playbackUrl': value.playbackUrl,
    'whipUrl': value.whipUrl,
  };
}

