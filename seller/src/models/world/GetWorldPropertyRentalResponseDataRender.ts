import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPropertyRentalResponseDataRenderShop,
  GetWorldPropertyRentalResponseDataRenderShopFromJSON,
  GetWorldPropertyRentalResponseDataRenderShopFromJSONTyped,
  GetWorldPropertyRentalResponseDataRenderShopToJSON,
} from './GetWorldPropertyRentalResponseDataRenderShop.ts';

export interface GetWorldPropertyRentalResponseDataRender {
  /**
   * Plot index on its street (side and slot); null draws the whole street.
   */
  plotIndex?: number | null;
  streetPlots: number;
  theme?: string | null;
  shop?: GetWorldPropertyRentalResponseDataRenderShop | null;
}

export function GetWorldPropertyRentalResponseDataRenderFromJSON(json: any): GetWorldPropertyRentalResponseDataRender {
  return GetWorldPropertyRentalResponseDataRenderFromJSONTyped(json, false);
}

export function GetWorldPropertyRentalResponseDataRenderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseDataRender {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plotIndex': !exists(json, 'plotIndex') ? undefined : json['plotIndex'],
    'streetPlots': json['streetPlots'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'shop': !exists(json, 'shop') ? undefined : GetWorldPropertyRentalResponseDataRenderShopFromJSON(json['shop']),
  };
}

export function GetWorldPropertyRentalResponseDataRenderToJSON(value?: GetWorldPropertyRentalResponseDataRender | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plotIndex': value.plotIndex,
    'streetPlots': value.streetPlots,
    'theme': value.theme,
    'shop': GetWorldPropertyRentalResponseDataRenderShopToJSON(value.shop),
  };
}

