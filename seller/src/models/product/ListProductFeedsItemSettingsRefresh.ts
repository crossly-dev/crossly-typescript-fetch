import { exists, mapValues } from '../../runtime.ts';
/**
 * How fresh the document is: built on every fetch, or rebuilt at most every N hours and served from a copy.
 */
export interface ListProductFeedsItemSettingsRefresh {
  mode: string;
}

export function ListProductFeedsItemSettingsRefreshFromJSON(json: any): ListProductFeedsItemSettingsRefresh {
  return ListProductFeedsItemSettingsRefreshFromJSONTyped(json, false);
}

export function ListProductFeedsItemSettingsRefreshFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemSettingsRefresh {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
  };
}

export function ListProductFeedsItemSettingsRefreshToJSON(value?: ListProductFeedsItemSettingsRefresh | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
  };
}

