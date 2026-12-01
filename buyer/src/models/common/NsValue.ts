import { exists, mapValues } from '../../runtime.ts';
/**
 * A barcode the client decoded on-device. The fast, free, exact path.
 */
export interface NsValue {
  ns: NsValueNsEnum;
  value: string;
}

export enum NsValueNsEnum {
  Discogs = 'discogs',
  Tcgplayer = 'tcgplayer',
  Gtin = 'gtin',
  StyleCode = 'style_code',
  LegoSet = 'lego_set',
  Asin = 'asin'
}

export function NsValueFromJSON(json: any): NsValue {
  return NsValueFromJSONTyped(json, false);
}

export function NsValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): NsValue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ns': json['ns'],
    'value': json['value'],
  };
}

export function NsValueToJSON(value?: NsValue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ns': value.ns,
    'value': value.value,
  };
}

