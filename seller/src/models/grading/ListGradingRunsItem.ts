import { exists, mapValues } from '../../runtime.ts';
export interface ListGradingRunsItem {
  id: string;
  graderSlug: string;
  graderName: string;
  tierSlug: string;
  tierName: string;
  priceCents: number;
  handlingCents: number;
  shippingCents: number;
  minCards: number;
  capacity: number;
  held: number;
  cutoffAt: string;
  status: string;
  /**
   * Against sending the same card alone at the grader's cheapest single-card tier.
   */
  savingsCents?: number | null;
  note?: string | null;
}

export function ListGradingRunsItemFromJSON(json: any): ListGradingRunsItem {
  return ListGradingRunsItemFromJSONTyped(json, false);
}

export function ListGradingRunsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGradingRunsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'tierSlug': json['tierSlug'],
    'tierName': json['tierName'],
    'priceCents': json['priceCents'],
    'handlingCents': json['handlingCents'],
    'shippingCents': json['shippingCents'],
    'minCards': json['minCards'],
    'capacity': json['capacity'],
    'held': json['held'],
    'cutoffAt': json['cutoffAt'],
    'status': json['status'],
    'savingsCents': !exists(json, 'savingsCents') ? undefined : json['savingsCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function ListGradingRunsItemToJSON(value?: ListGradingRunsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'tierSlug': value.tierSlug,
    'tierName': value.tierName,
    'priceCents': value.priceCents,
    'handlingCents': value.handlingCents,
    'shippingCents': value.shippingCents,
    'minCards': value.minCards,
    'capacity': value.capacity,
    'held': value.held,
    'cutoffAt': value.cutoffAt,
    'status': value.status,
    'savingsCents': value.savingsCents,
    'note': value.note,
  };
}

