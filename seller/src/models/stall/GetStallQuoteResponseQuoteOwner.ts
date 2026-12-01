import { exists, mapValues } from '../../runtime.ts';
export interface GetStallQuoteResponseQuoteOwner {
  kind: GetStallQuoteResponseQuoteOwnerKindEnum;
  isCrossly: boolean;
}

export enum GetStallQuoteResponseQuoteOwnerKindEnum {
  Platform = 'platform',
  Plot = 'plot',
  Street = 'street'
}

export function GetStallQuoteResponseQuoteOwnerFromJSON(json: any): GetStallQuoteResponseQuoteOwner {
  return GetStallQuoteResponseQuoteOwnerFromJSONTyped(json, false);
}

export function GetStallQuoteResponseQuoteOwnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallQuoteResponseQuoteOwner {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'isCrossly': json['isCrossly'],
  };
}

export function GetStallQuoteResponseQuoteOwnerToJSON(value?: GetStallQuoteResponseQuoteOwner | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'isCrossly': value.isCrossly,
  };
}

