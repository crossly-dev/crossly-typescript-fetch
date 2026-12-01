import { exists, mapValues } from '../../runtime.ts';
/**
 * Signed in only.
 */
export interface GetWorldChestResponseDataMine {
  openedThis: boolean;
  opened: number;
}

export function GetWorldChestResponseDataMineFromJSON(json: any): GetWorldChestResponseDataMine {
  return GetWorldChestResponseDataMineFromJSONTyped(json, false);
}

export function GetWorldChestResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChestResponseDataMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'openedThis': json['openedThis'],
    'opened': json['opened'],
  };
}

export function GetWorldChestResponseDataMineToJSON(value?: GetWorldChestResponseDataMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'openedThis': value.openedThis,
    'opened': value.opened,
  };
}

