import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPriceWidgetsItemFrame {
  width: number;
  height: number;
}

export function ListVaultMarketPriceWidgetsItemFrameFromJSON(json: any): ListVaultMarketPriceWidgetsItemFrame {
  return ListVaultMarketPriceWidgetsItemFrameFromJSONTyped(json, false);
}

export function ListVaultMarketPriceWidgetsItemFrameFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsItemFrame {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'width': json['width'],
    'height': json['height'],
  };
}

export function ListVaultMarketPriceWidgetsItemFrameToJSON(value?: ListVaultMarketPriceWidgetsItemFrame | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'width': value.width,
    'height': value.height,
  };
}

