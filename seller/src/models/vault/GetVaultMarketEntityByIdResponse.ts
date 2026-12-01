import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketEntityByIdResponseCan,
  GetVaultMarketEntityByIdResponseCanFromJSON,
  GetVaultMarketEntityByIdResponseCanFromJSONTyped,
  GetVaultMarketEntityByIdResponseCanToJSON,
} from './GetVaultMarketEntityByIdResponseCan.ts';
import {
  GetVaultMarketEntityByIdResponseEntity,
  GetVaultMarketEntityByIdResponseEntityFromJSON,
  GetVaultMarketEntityByIdResponseEntityFromJSONTyped,
  GetVaultMarketEntityByIdResponseEntityToJSON,
} from './GetVaultMarketEntityByIdResponseEntity.ts';
import {
  GetVaultMarketEntityByIdResponseHalts,
  GetVaultMarketEntityByIdResponseHaltsFromJSON,
  GetVaultMarketEntityByIdResponseHaltsFromJSONTyped,
  GetVaultMarketEntityByIdResponseHaltsToJSON,
} from './GetVaultMarketEntityByIdResponseHalts.ts';
import {
  GetVaultMarketEntityByIdResponseMembers,
  GetVaultMarketEntityByIdResponseMembersFromJSON,
  GetVaultMarketEntityByIdResponseMembersFromJSONTyped,
  GetVaultMarketEntityByIdResponseMembersToJSON,
} from './GetVaultMarketEntityByIdResponseMembers.ts';
import {
  GetVaultMarketEntityByIdResponseSubaccounts,
  GetVaultMarketEntityByIdResponseSubaccountsFromJSON,
  GetVaultMarketEntityByIdResponseSubaccountsFromJSONTyped,
  GetVaultMarketEntityByIdResponseSubaccountsToJSON,
} from './GetVaultMarketEntityByIdResponseSubaccounts.ts';

export interface GetVaultMarketEntityByIdResponse {
  entity: GetVaultMarketEntityByIdResponseEntity;
  myRole: GetVaultMarketEntityByIdResponseMyRoleEnum;
  can: GetVaultMarketEntityByIdResponseCan;
  members: Array<GetVaultMarketEntityByIdResponseMembers>;
  subaccounts: Array<GetVaultMarketEntityByIdResponseSubaccounts>;
  halts: Array<GetVaultMarketEntityByIdResponseHalts>;
}

export enum GetVaultMarketEntityByIdResponseMyRoleEnum {
  Viewer = 'viewer',
  Trader = 'trader',
  Admin = 'admin',
  Ops = 'ops',
  Risk = 'risk'
}

export function GetVaultMarketEntityByIdResponseFromJSON(json: any): GetVaultMarketEntityByIdResponse {
  return GetVaultMarketEntityByIdResponseFromJSONTyped(json, false);
}

export function GetVaultMarketEntityByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entity': GetVaultMarketEntityByIdResponseEntityFromJSON(json['entity']),
    'myRole': json['myRole'],
    'can': GetVaultMarketEntityByIdResponseCanFromJSON(json['can']),
    'members': ((json['members'] as Array<any>).map(GetVaultMarketEntityByIdResponseMembersFromJSON)),
    'subaccounts': ((json['subaccounts'] as Array<any>).map(GetVaultMarketEntityByIdResponseSubaccountsFromJSON)),
    'halts': ((json['halts'] as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsFromJSON)),
  };
}

export function GetVaultMarketEntityByIdResponseToJSON(value?: GetVaultMarketEntityByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entity': GetVaultMarketEntityByIdResponseEntityToJSON(value.entity),
    'myRole': value.myRole,
    'can': GetVaultMarketEntityByIdResponseCanToJSON(value.can),
    'members': ((value.members as Array<any>).map(GetVaultMarketEntityByIdResponseMembersToJSON)),
    'subaccounts': ((value.subaccounts as Array<any>).map(GetVaultMarketEntityByIdResponseSubaccountsToJSON)),
    'halts': ((value.halts as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsToJSON)),
  };
}

