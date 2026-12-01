import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionPaperResponseWorkingOrders,
  GetVaultMarketPredictionPaperResponseWorkingOrdersFromJSON,
  GetVaultMarketPredictionPaperResponseWorkingOrdersFromJSONTyped,
  GetVaultMarketPredictionPaperResponseWorkingOrdersToJSON,
} from './GetVaultMarketPredictionPaperResponseWorkingOrders.ts';
import {
  ListVaultMarketPredictionPositionsItem,
  ListVaultMarketPredictionPositionsItemFromJSON,
  ListVaultMarketPredictionPositionsItemFromJSONTyped,
  ListVaultMarketPredictionPositionsItemToJSON,
} from './ListVaultMarketPredictionPositionsItem.ts';

export interface GetVaultMarketPredictionPaperResponse {
  playMoney: boolean;
  label: string;
  startingCents: number;
  cashCents: number;
  lockedCents: number;
  buyingPowerCents: number;
  openCostCents: number;
  positions: Array<ListVaultMarketPredictionPositionsItem>;
  workingOrders: Array<GetVaultMarketPredictionPaperResponseWorkingOrders>;
}

export function GetVaultMarketPredictionPaperResponseFromJSON(json: any): GetVaultMarketPredictionPaperResponse {
  return GetVaultMarketPredictionPaperResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionPaperResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionPaperResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'playMoney': json['playMoney'],
    'label': json['label'],
    'startingCents': json['startingCents'],
    'cashCents': json['cashCents'],
    'lockedCents': json['lockedCents'],
    'buyingPowerCents': json['buyingPowerCents'],
    'openCostCents': json['openCostCents'],
    'positions': ((json['positions'] as Array<any>).map(ListVaultMarketPredictionPositionsItemFromJSON)),
    'workingOrders': ((json['workingOrders'] as Array<any>).map(GetVaultMarketPredictionPaperResponseWorkingOrdersFromJSON)),
  };
}

export function GetVaultMarketPredictionPaperResponseToJSON(value?: GetVaultMarketPredictionPaperResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'playMoney': value.playMoney,
    'label': value.label,
    'startingCents': value.startingCents,
    'cashCents': value.cashCents,
    'lockedCents': value.lockedCents,
    'buyingPowerCents': value.buyingPowerCents,
    'openCostCents': value.openCostCents,
    'positions': ((value.positions as Array<any>).map(ListVaultMarketPredictionPositionsItemToJSON)),
    'workingOrders': ((value.workingOrders as Array<any>).map(GetVaultMarketPredictionPaperResponseWorkingOrdersToJSON)),
  };
}

