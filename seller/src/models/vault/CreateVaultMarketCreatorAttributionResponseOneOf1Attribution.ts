import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketCreatorAttributionResponseOneOf1Attribution {
  creator: string;
  source: CreateVaultMarketCreatorAttributionResponseOneOf1AttributionSourceEnum;
  startedAt: string;
  expiresAt: string;
  live: boolean;
  disclosure: string;
}

export enum CreateVaultMarketCreatorAttributionResponseOneOf1AttributionSourceEnum {
  Link = 'link',
  Code = 'code'
}

export function CreateVaultMarketCreatorAttributionResponseOneOf1AttributionFromJSON(json: any): CreateVaultMarketCreatorAttributionResponseOneOf1Attribution {
  return CreateVaultMarketCreatorAttributionResponseOneOf1AttributionFromJSONTyped(json, false);
}

export function CreateVaultMarketCreatorAttributionResponseOneOf1AttributionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketCreatorAttributionResponseOneOf1Attribution {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creator': json['creator'],
    'source': json['source'],
    'startedAt': json['startedAt'],
    'expiresAt': json['expiresAt'],
    'live': json['live'],
    'disclosure': json['disclosure'],
  };
}

export function CreateVaultMarketCreatorAttributionResponseOneOf1AttributionToJSON(value?: CreateVaultMarketCreatorAttributionResponseOneOf1Attribution | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creator': value.creator,
    'source': value.source,
    'startedAt': value.startedAt,
    'expiresAt': value.expiresAt,
    'live': value.live,
    'disclosure': value.disclosure,
  };
}

