import { exists, mapValues } from '../../runtime.ts';
/**
 * The showroom standing there (public ones only on public reads); null = vacant. Absent on older reads.
 */
export interface GetWorldPropertyRentalResponseDataRenderShop {
  name: string;
  /**
   * `#rrggbb`, or null for the street's default.
   */
  colour?: string | null;
}

export function GetWorldPropertyRentalResponseDataRenderShopFromJSON(json: any): GetWorldPropertyRentalResponseDataRenderShop {
  return GetWorldPropertyRentalResponseDataRenderShopFromJSONTyped(json, false);
}

export function GetWorldPropertyRentalResponseDataRenderShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseDataRenderShop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'colour': !exists(json, 'colour') ? undefined : json['colour'],
  };
}

export function GetWorldPropertyRentalResponseDataRenderShopToJSON(value?: GetWorldPropertyRentalResponseDataRenderShop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'colour': value.colour,
  };
}

