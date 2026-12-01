import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorEarningReconcileResponseLines {
  source: GetCreatorEarningReconcileResponseLinesSourceEnum;
  rail: GetCreatorEarningReconcileResponseLinesRailEnum;
  unit: GetCreatorEarningReconcileResponseLinesUnitEnum;
  ledger: string;
  viewNet: string;
  ledgerNet: string;
  viewCount: number;
  ledgerCount: number;
  matches: boolean;
}

export enum GetCreatorEarningReconcileResponseLinesSourceEnum {
  ItemSale = 'item_sale',
  ClassicStore = 'classic_store',
  VaultCreatorCode = 'vault_creator_code',
  ItemRoyalty = 'item_royalty',
  CardSale = 'card_sale',
  ResaleRoyalty = 'resale_royalty',
  ProductionRoyalty = 'production_royalty',
  WorldPass = 'world_pass',
  WorldProduct = 'world_product',
  WorldSubscription = 'world_subscription',
  WorldPrivateServer = 'world_private_server',
  WorldPaidAccess = 'world_paid_access',
  WorldCommerceAffiliate = 'world_commerce_affiliate',
  ToolboxAsset = 'toolbox_asset',
  CreatorRewards = 'creator_rewards',
  WorldAds = 'world_ads'
}/**
*/
export enum GetCreatorEarningReconcileResponseLinesRailEnum {
  Cash = 'cash',
  Cosm = 'cosm',
  Cbx = 'cbx'
}/**
*/
export enum GetCreatorEarningReconcileResponseLinesUnitEnum {
  CbxBaseUnits = 'cbx_base_units',
  UsdCents = 'usd_cents',
  CosmBaseUnits = 'cosm_base_units'
}

export function GetCreatorEarningReconcileResponseLinesFromJSON(json: any): GetCreatorEarningReconcileResponseLines {
  return GetCreatorEarningReconcileResponseLinesFromJSONTyped(json, false);
}

export function GetCreatorEarningReconcileResponseLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEarningReconcileResponseLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'rail': json['rail'],
    'unit': json['unit'],
    'ledger': json['ledger'],
    'viewNet': json['viewNet'],
    'ledgerNet': json['ledgerNet'],
    'viewCount': json['viewCount'],
    'ledgerCount': json['ledgerCount'],
    'matches': json['matches'],
  };
}

export function GetCreatorEarningReconcileResponseLinesToJSON(value?: GetCreatorEarningReconcileResponseLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'rail': value.rail,
    'unit': value.unit,
    'ledger': value.ledger,
    'viewNet': value.viewNet,
    'ledgerNet': value.ledgerNet,
    'viewCount': value.viewCount,
    'ledgerCount': value.ledgerCount,
    'matches': value.matches,
  };
}

