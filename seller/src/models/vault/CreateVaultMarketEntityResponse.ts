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

export interface CreateVaultMarketEntityResponse {
  onboardingUrl?: string | null;
  entity: GetVaultMarketEntityByIdResponseEntity;
  myRole: CreateVaultMarketEntityResponseMyRoleEnum;
  can: GetVaultMarketEntityByIdResponseCan;
  members: Array<GetVaultMarketEntityByIdResponseMembers>;
  subaccounts: Array<GetVaultMarketEntityByIdResponseSubaccounts>;
  halts: Array<GetVaultMarketEntityByIdResponseHalts>;
}

export enum CreateVaultMarketEntityResponseMyRoleEnum {
  Viewer = 'viewer',
  Trader = 'trader',
  Admin = 'admin',
  Ops = 'ops',
  Risk = 'risk'
}

export function CreateVaultMarketEntityResponseFromJSON(json: any): CreateVaultMarketEntityResponse {
  return CreateVaultMarketEntityResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'onboardingUrl': !exists(json, 'onboardingUrl') ? undefined : json['onboardingUrl'],
    'entity': GetVaultMarketEntityByIdResponseEntityFromJSON(json['entity']),
    'myRole': json['myRole'],
    'can': GetVaultMarketEntityByIdResponseCanFromJSON(json['can']),
    'members': ((json['members'] as Array<any>).map(GetVaultMarketEntityByIdResponseMembersFromJSON)),
    'subaccounts': ((json['subaccounts'] as Array<any>).map(GetVaultMarketEntityByIdResponseSubaccountsFromJSON)),
    'halts': ((json['halts'] as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsFromJSON)),
  };
}

export function CreateVaultMarketEntityResponseToJSON(value?: CreateVaultMarketEntityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'onboardingUrl': value.onboardingUrl,
    'entity': GetVaultMarketEntityByIdResponseEntityToJSON(value.entity),
    'myRole': value.myRole,
    'can': GetVaultMarketEntityByIdResponseCanToJSON(value.can),
    'members': ((value.members as Array<any>).map(GetVaultMarketEntityByIdResponseMembersToJSON)),
    'subaccounts': ((value.subaccounts as Array<any>).map(GetVaultMarketEntityByIdResponseSubaccountsToJSON)),
    'halts': ((value.halts as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsToJSON)),
  };
}

