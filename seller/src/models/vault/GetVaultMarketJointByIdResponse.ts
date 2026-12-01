import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketJointByIdResponseActivity,
  GetVaultMarketJointByIdResponseActivityFromJSON,
  GetVaultMarketJointByIdResponseActivityFromJSONTyped,
  GetVaultMarketJointByIdResponseActivityToJSON,
} from './GetVaultMarketJointByIdResponseActivity.ts';
import {
  GetVaultMarketJointByIdResponseEligible,
  GetVaultMarketJointByIdResponseEligibleFromJSON,
  GetVaultMarketJointByIdResponseEligibleFromJSONTyped,
  GetVaultMarketJointByIdResponseEligibleToJSON,
} from './GetVaultMarketJointByIdResponseEligible.ts';
import {
  GetVaultMarketJointByIdResponseGate,
  GetVaultMarketJointByIdResponseGateFromJSON,
  GetVaultMarketJointByIdResponseGateFromJSONTyped,
  GetVaultMarketJointByIdResponseGateToJSON,
} from './GetVaultMarketJointByIdResponseGate.ts';
import {
  GetVaultMarketJointByIdResponseMe,
  GetVaultMarketJointByIdResponseMeFromJSON,
  GetVaultMarketJointByIdResponseMeFromJSONTyped,
  GetVaultMarketJointByIdResponseMeToJSON,
} from './GetVaultMarketJointByIdResponseMe.ts';
import {
  GetVaultMarketJointByIdResponseMembers,
  GetVaultMarketJointByIdResponseMembersFromJSON,
  GetVaultMarketJointByIdResponseMembersFromJSONTyped,
  GetVaultMarketJointByIdResponseMembersToJSON,
} from './GetVaultMarketJointByIdResponseMembers.ts';
import {
  GetVaultMarketJointByIdResponseTotals,
  GetVaultMarketJointByIdResponseTotalsFromJSON,
  GetVaultMarketJointByIdResponseTotalsFromJSONTyped,
  GetVaultMarketJointByIdResponseTotalsToJSON,
} from './GetVaultMarketJointByIdResponseTotals.ts';
import {
  GetVaultMarketJointByIdResponseTrades,
  GetVaultMarketJointByIdResponseTradesFromJSON,
  GetVaultMarketJointByIdResponseTradesFromJSONTyped,
  GetVaultMarketJointByIdResponseTradesToJSON,
} from './GetVaultMarketJointByIdResponseTrades.ts';
import {
  GetVaultMarketJointByIdResponseUnits,
  GetVaultMarketJointByIdResponseUnitsFromJSON,
  GetVaultMarketJointByIdResponseUnitsFromJSONTyped,
  GetVaultMarketJointByIdResponseUnitsToJSON,
} from './GetVaultMarketJointByIdResponseUnits.ts';

export interface GetVaultMarketJointByIdResponse {
  gate: GetVaultMarketJointByIdResponseGate;
  id: string;
  name: string;
  status: string;
  createdAt: string;
  me: GetVaultMarketJointByIdResponseMe;
  members: Array<GetVaultMarketJointByIdResponseMembers>;
  units: Array<GetVaultMarketJointByIdResponseUnits>;
  totals: GetVaultMarketJointByIdResponseTotals;
  trades: Array<GetVaultMarketJointByIdResponseTrades>;
  eligible: Array<GetVaultMarketJointByIdResponseEligible>;
  activity: Array<GetVaultMarketJointByIdResponseActivity>;
}

export function GetVaultMarketJointByIdResponseFromJSON(json: any): GetVaultMarketJointByIdResponse {
  return GetVaultMarketJointByIdResponseFromJSONTyped(json, false);
}

export function GetVaultMarketJointByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gate': GetVaultMarketJointByIdResponseGateFromJSON(json['gate']),
    'id': json['id'],
    'name': json['name'],
    'status': json['status'],
    'createdAt': json['createdAt'],
    'me': GetVaultMarketJointByIdResponseMeFromJSON(json['me']),
    'members': ((json['members'] as Array<any>).map(GetVaultMarketJointByIdResponseMembersFromJSON)),
    'units': ((json['units'] as Array<any>).map(GetVaultMarketJointByIdResponseUnitsFromJSON)),
    'totals': GetVaultMarketJointByIdResponseTotalsFromJSON(json['totals']),
    'trades': ((json['trades'] as Array<any>).map(GetVaultMarketJointByIdResponseTradesFromJSON)),
    'eligible': ((json['eligible'] as Array<any>).map(GetVaultMarketJointByIdResponseEligibleFromJSON)),
    'activity': ((json['activity'] as Array<any>).map(GetVaultMarketJointByIdResponseActivityFromJSON)),
  };
}

export function GetVaultMarketJointByIdResponseToJSON(value?: GetVaultMarketJointByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gate': GetVaultMarketJointByIdResponseGateToJSON(value.gate),
    'id': value.id,
    'name': value.name,
    'status': value.status,
    'createdAt': value.createdAt,
    'me': GetVaultMarketJointByIdResponseMeToJSON(value.me),
    'members': ((value.members as Array<any>).map(GetVaultMarketJointByIdResponseMembersToJSON)),
    'units': ((value.units as Array<any>).map(GetVaultMarketJointByIdResponseUnitsToJSON)),
    'totals': GetVaultMarketJointByIdResponseTotalsToJSON(value.totals),
    'trades': ((value.trades as Array<any>).map(GetVaultMarketJointByIdResponseTradesToJSON)),
    'eligible': ((value.eligible as Array<any>).map(GetVaultMarketJointByIdResponseEligibleToJSON)),
    'activity': ((value.activity as Array<any>).map(GetVaultMarketJointByIdResponseActivityToJSON)),
  };
}

