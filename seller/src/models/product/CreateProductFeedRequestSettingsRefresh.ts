import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductFeedRequestSettingsRefresh {
  mode: string;
  everyHours?: any | null;
}

export function CreateProductFeedRequestSettingsRefreshFromJSON(json: any): CreateProductFeedRequestSettingsRefresh {
  return CreateProductFeedRequestSettingsRefreshFromJSONTyped(json, false);
}

export function CreateProductFeedRequestSettingsRefreshFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettingsRefresh {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'everyHours': !exists(json, 'everyHours') ? undefined : json['everyHours'],
  };
}

export function CreateProductFeedRequestSettingsRefreshToJSON(value?: CreateProductFeedRequestSettingsRefresh | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'everyHours': value.everyHours,
  };
}

