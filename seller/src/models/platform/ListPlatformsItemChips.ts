import { exists, mapValues } from '../../runtime.ts';
export interface ListPlatformsItemChips {
  id: ListPlatformsItemChipsIdEnum;
  /**
   * Two or three words, shown in the chip.
   */
  label: string;
  /**
   * The sentence shown on hover / tap. Seller-facing, never developer text.
   */
  detail: string;
}

export enum ListPlatformsItemChipsIdEnum {
  Beta = 'beta',
  ListingSoon = 'listing_soon',
  OrdersSoon = 'orders_soon',
  MessagesSoon = 'messages_soon',
  LabelsSoon = 'labels_soon'
}

export function ListPlatformsItemChipsFromJSON(json: any): ListPlatformsItemChips {
  return ListPlatformsItemChipsFromJSONTyped(json, false);
}

export function ListPlatformsItemChipsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPlatformsItemChips {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'detail': json['detail'],
  };
}

export function ListPlatformsItemChipsToJSON(value?: ListPlatformsItemChips | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'detail': value.detail,
  };
}

