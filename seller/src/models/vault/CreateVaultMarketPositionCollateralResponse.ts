import { exists, mapValues } from '../../runtime.ts';
import {
  StatusResponse,
  StatusResponseFromJSON,
  StatusResponseFromJSONTyped,
  StatusResponseToJSON,
} from '../common/StatusResponse.ts';

export interface CreateVaultMarketPositionCollateralResponse {
  topUp: StatusResponse;
  id: string;
  kind: CreateVaultMarketPositionCollateralResponseKindEnum;
  status: string;
  bookKey: string;
  variantId: string;
  condition: string;
  gradeKey?: string | null;
  units: number;
  entryCents?: number | null;
  exitCents?: number | null;
  limitCents?: number | null;
  leverageX100: number;
  collateralUsdCents: number;
  collateralCbxValueCents: number;
  collateralCbxBaseUnits: string;
  loanCents: number;
  proceedsCents: number;
  feesOwedCents: number;
  feesPaidCents: number;
  interestOwedCents: number;
  interestPaidCents: number;
  tier?: string | null;
  markCents?: number | null;
  healthBps?: number | null;
  calledAt?: string | null;
  unrealisedPnlCents?: number | null;
  realizedPnlCents?: number | null;
  /**
   * 'pending' while the custodian is still taking the collateral (the order is not on the book yet).
   */
  collateralState: string;
  settled: boolean;
  needsOps: boolean;
  shortfallUnpaidCents: number;
  openedAt?: string | null;
  closedAt?: string | null;
  createdAt: string;
}

export enum CreateVaultMarketPositionCollateralResponseKindEnum {
  Short = 'short',
  Long = 'long'
}

export function CreateVaultMarketPositionCollateralResponseFromJSON(json: any): CreateVaultMarketPositionCollateralResponse {
  return CreateVaultMarketPositionCollateralResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPositionCollateralResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPositionCollateralResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'topUp': StatusResponseFromJSON(json['topUp']),
    'id': json['id'],
    'kind': json['kind'],
    'status': json['status'],
    'bookKey': json['bookKey'],
    'variantId': json['variantId'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'units': json['units'],
    'entryCents': !exists(json, 'entryCents') ? undefined : json['entryCents'],
    'exitCents': !exists(json, 'exitCents') ? undefined : json['exitCents'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'leverageX100': json['leverageX100'],
    'collateralUsdCents': json['collateralUsdCents'],
    'collateralCbxValueCents': json['collateralCbxValueCents'],
    'collateralCbxBaseUnits': json['collateralCbxBaseUnits'],
    'loanCents': json['loanCents'],
    'proceedsCents': json['proceedsCents'],
    'feesOwedCents': json['feesOwedCents'],
    'feesPaidCents': json['feesPaidCents'],
    'interestOwedCents': json['interestOwedCents'],
    'interestPaidCents': json['interestPaidCents'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'healthBps': !exists(json, 'healthBps') ? undefined : json['healthBps'],
    'calledAt': !exists(json, 'calledAt') ? undefined : json['calledAt'],
    'unrealisedPnlCents': !exists(json, 'unrealisedPnlCents') ? undefined : json['unrealisedPnlCents'],
    'realizedPnlCents': !exists(json, 'realizedPnlCents') ? undefined : json['realizedPnlCents'],
    'collateralState': json['collateralState'],
    'settled': json['settled'],
    'needsOps': json['needsOps'],
    'shortfallUnpaidCents': json['shortfallUnpaidCents'],
    'openedAt': !exists(json, 'openedAt') ? undefined : json['openedAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'createdAt': json['createdAt'],
  };
}

export function CreateVaultMarketPositionCollateralResponseToJSON(value?: CreateVaultMarketPositionCollateralResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'topUp': StatusResponseToJSON(value.topUp),
    'id': value.id,
    'kind': value.kind,
    'status': value.status,
    'bookKey': value.bookKey,
    'variantId': value.variantId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'units': value.units,
    'entryCents': value.entryCents,
    'exitCents': value.exitCents,
    'limitCents': value.limitCents,
    'leverageX100': value.leverageX100,
    'collateralUsdCents': value.collateralUsdCents,
    'collateralCbxValueCents': value.collateralCbxValueCents,
    'collateralCbxBaseUnits': value.collateralCbxBaseUnits,
    'loanCents': value.loanCents,
    'proceedsCents': value.proceedsCents,
    'feesOwedCents': value.feesOwedCents,
    'feesPaidCents': value.feesPaidCents,
    'interestOwedCents': value.interestOwedCents,
    'interestPaidCents': value.interestPaidCents,
    'tier': value.tier,
    'markCents': value.markCents,
    'healthBps': value.healthBps,
    'calledAt': value.calledAt,
    'unrealisedPnlCents': value.unrealisedPnlCents,
    'realizedPnlCents': value.realizedPnlCents,
    'collateralState': value.collateralState,
    'settled': value.settled,
    'needsOps': value.needsOps,
    'shortfallUnpaidCents': value.shortfallUnpaidCents,
    'openedAt': value.openedAt,
    'closedAt': value.closedAt,
    'createdAt': value.createdAt,
  };
}

