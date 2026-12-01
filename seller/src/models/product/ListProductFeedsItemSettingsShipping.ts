import { exists, mapValues } from '../../runtime.ts';
export interface ListProductFeedsItemSettingsShipping {
  /**
   * ISO 3166-1 alpha-2.
   */
  country: string;
  region?: string | null;
  service?: string | null;
  /**
   * In the feed's currency.
   */
  price: number;
}

export function ListProductFeedsItemSettingsShippingFromJSON(json: any): ListProductFeedsItemSettingsShipping {
  return ListProductFeedsItemSettingsShippingFromJSONTyped(json, false);
}

export function ListProductFeedsItemSettingsShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemSettingsShipping {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'country': json['country'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'service': !exists(json, 'service') ? undefined : json['service'],
    'price': json['price'],
  };
}

export function ListProductFeedsItemSettingsShippingToJSON(value?: ListProductFeedsItemSettingsShipping | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'country': value.country,
    'region': value.region,
    'service': value.service,
    'price': value.price,
  };
}

