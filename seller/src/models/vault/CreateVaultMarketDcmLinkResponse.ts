import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketDcmLinkResponseOneOfAccount,
  CreateVaultMarketDcmLinkResponseOneOfAccountFromJSON,
  CreateVaultMarketDcmLinkResponseOneOfAccountFromJSONTyped,
  CreateVaultMarketDcmLinkResponseOneOfAccountToJSON,
} from './CreateVaultMarketDcmLinkResponseOneOfAccount.ts';
import {
  CreateVaultMarketDcmLinkResponseOneOfPositions,
  CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSON,
  CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSONTyped,
  CreateVaultMarketDcmLinkResponseOneOfPositionsToJSON,
} from './CreateVaultMarketDcmLinkResponseOneOfPositions.ts';

export interface CreateVaultMarketDcmLinkResponse {
  linked: boolean;
  accountRef: any | null;
  linkedAt: any | null;
  hedgesReportedAt?: any | null;
  positions: Array<CreateVaultMarketDcmLinkResponseOneOfPositions>;
  dcm?: string | null;
  open: boolean;
  missing: Array<string>;
  readOnly: string;
  account: CreateVaultMarketDcmLinkResponseOneOfAccount;
}

export function CreateVaultMarketDcmLinkResponseFromJSON(json: any): CreateVaultMarketDcmLinkResponse {
  return CreateVaultMarketDcmLinkResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketDcmLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'linked': json['linked'],
    'accountRef': json['accountRef'],
    'linkedAt': json['linkedAt'],
    'hedgesReportedAt': !exists(json, 'hedgesReportedAt') ? undefined : json['hedgesReportedAt'],
    'positions': ((json['positions'] as Array<any>).map(CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSON)),
    'dcm': !exists(json, 'dcm') ? undefined : json['dcm'],
    'open': json['open'],
    'missing': json['missing'],
    'readOnly': json['readOnly'],
    'account': CreateVaultMarketDcmLinkResponseOneOfAccountFromJSON(json['account']),
  };
}

export function CreateVaultMarketDcmLinkResponseToJSON(value?: CreateVaultMarketDcmLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'linked': value.linked,
    'accountRef': value.accountRef,
    'linkedAt': value.linkedAt,
    'hedgesReportedAt': value.hedgesReportedAt,
    'positions': ((value.positions as Array<any>).map(CreateVaultMarketDcmLinkResponseOneOfPositionsToJSON)),
    'dcm': value.dcm,
    'open': value.open,
    'missing': value.missing,
    'readOnly': value.readOnly,
    'account': CreateVaultMarketDcmLinkResponseOneOfAccountToJSON(value.account),
  };
}

