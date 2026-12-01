import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorEarningsItem {
  rail: ListCreatorEarningsItemRailEnum;
  source: ListCreatorEarningsItemSourceEnum;
  sourceTable: string;
  sourceRowId: string;
  orderRef?: string | null;
  productRef?: string | null;
  productName?: string | null;
  gross?: string | null;
  shareBps?: number | null;
  amount: string;
  unit: ListCreatorEarningsItemUnitEnum;
  state: ListCreatorEarningsItemStateEnum;
  occurredAt: string;
  /**
   * The Carnival game (experience id) a Crossly Carnival row was earned in; null for every other rail.
   */
  gameId?: string | null;
}

export enum ListCreatorEarningsItemRailEnum {
  Cash = 'cash',
  Cosm = 'cosm',
  Cbx = 'cbx'
}/**
*/
export enum ListCreatorEarningsItemSourceEnum {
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
export enum ListCreatorEarningsItemUnitEnum {
  CbxBaseUnits = 'cbx_base_units',
  UsdCents = 'usd_cents',
  CosmBaseUnits = 'cosm_base_units'
}/**
*/
export enum ListCreatorEarningsItemStateEnum {
  Available = 'available',
  Paid = 'paid',
  Reversed = 'reversed'
}

export function ListCreatorEarningsItemFromJSON(json: any): ListCreatorEarningsItem {
  return ListCreatorEarningsItemFromJSONTyped(json, false);
}

export function ListCreatorEarningsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorEarningsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rail': json['rail'],
    'source': json['source'],
    'sourceTable': json['sourceTable'],
    'sourceRowId': json['sourceRowId'],
    'orderRef': !exists(json, 'orderRef') ? undefined : json['orderRef'],
    'productRef': !exists(json, 'productRef') ? undefined : json['productRef'],
    'productName': !exists(json, 'productName') ? undefined : json['productName'],
    'gross': !exists(json, 'gross') ? undefined : json['gross'],
    'shareBps': !exists(json, 'shareBps') ? undefined : json['shareBps'],
    'amount': json['amount'],
    'unit': json['unit'],
    'state': json['state'],
    'occurredAt': json['occurredAt'],
    'gameId': !exists(json, 'gameId') ? undefined : json['gameId'],
  };
}

export function ListCreatorEarningsItemToJSON(value?: ListCreatorEarningsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rail': value.rail,
    'source': value.source,
    'sourceTable': value.sourceTable,
    'sourceRowId': value.sourceRowId,
    'orderRef': value.orderRef,
    'productRef': value.productRef,
    'productName': value.productName,
    'gross': value.gross,
    'shareBps': value.shareBps,
    'amount': value.amount,
    'unit': value.unit,
    'state': value.state,
    'occurredAt': value.occurredAt,
    'gameId': value.gameId,
  };
}

