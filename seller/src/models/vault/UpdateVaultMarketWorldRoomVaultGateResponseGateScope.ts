import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketWorldRoomVaultGateResponseGateScope {
  kind: UpdateVaultMarketWorldRoomVaultGateResponseGateScopeKindEnum;
  /**
   * product: the catalogue sku id; bullion: the family slug; category: the category slug.
   */
  ref: string;
  label?: string | null;
}

export enum UpdateVaultMarketWorldRoomVaultGateResponseGateScopeKindEnum {
  Category = 'category',
  Product = 'product',
  Bullion = 'bullion'
}

export function UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON(json: any): UpdateVaultMarketWorldRoomVaultGateResponseGateScope {
  return UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSONTyped(json, false);
}

export function UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketWorldRoomVaultGateResponseGateScope {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'ref': json['ref'],
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON(value?: UpdateVaultMarketWorldRoomVaultGateResponseGateScope | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'ref': value.ref,
    'label': value.label,
  };
}

