import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataOptionsSeasonal {
  /**
   * Inclusive YYYY-MM-DD.
   */
  start: string;
  end: string;
  label?: string | null;
  adjustBps: number;
}

export function GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsSeasonal {
  return GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsSeasonal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': json['start'],
    'end': json['end'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'adjustBps': json['adjustBps'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsSeasonalToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsSeasonal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'start': value.start,
    'end': value.end,
    'label': value.label,
    'adjustBps': value.adjustBps,
  };
}

