import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPositionResponseAuctionsItem,
  GetVaultMarketPositionResponseAuctionsItemFromJSON,
  GetVaultMarketPositionResponseAuctionsItemFromJSONTyped,
  GetVaultMarketPositionResponseAuctionsItemToJSON,
} from './GetVaultMarketPositionResponseAuctionsItem.ts';
import {
  GetVaultMarketPositionResponseInstructions,
  GetVaultMarketPositionResponseInstructionsFromJSON,
  GetVaultMarketPositionResponseInstructionsFromJSONTyped,
  GetVaultMarketPositionResponseInstructionsToJSON,
} from './GetVaultMarketPositionResponseInstructions.ts';
import {
  GetVaultMarketPositionResponseLegs,
  GetVaultMarketPositionResponseLegsFromJSON,
  GetVaultMarketPositionResponseLegsFromJSONTyped,
  GetVaultMarketPositionResponseLegsToJSON,
} from './GetVaultMarketPositionResponseLegs.ts';
import {
  GetVaultMarketPositionResponseLoans,
  GetVaultMarketPositionResponseLoansFromJSON,
  GetVaultMarketPositionResponseLoansFromJSONTyped,
  GetVaultMarketPositionResponseLoansToJSON,
} from './GetVaultMarketPositionResponseLoans.ts';
import {
  GetVaultMarketPositionResponseSplits,
  GetVaultMarketPositionResponseSplitsFromJSON,
  GetVaultMarketPositionResponseSplitsFromJSONTyped,
  GetVaultMarketPositionResponseSplitsToJSON,
} from './GetVaultMarketPositionResponseSplits.ts';

export interface GetVaultMarketPositionResponse {
  loans: Array<GetVaultMarketPositionResponseLoans>;
  auctions: Array<GetVaultMarketPositionResponseAuctionsItem>;
  instructions: Array<GetVaultMarketPositionResponseInstructions>;
  legs: Array<GetVaultMarketPositionResponseLegs>;
  splits: Array<GetVaultMarketPositionResponseSplits>;
  id: string;
  kind: GetVaultMarketPositionResponseKindEnum;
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

export enum GetVaultMarketPositionResponseKindEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketPositionResponseFromJSON(json: any): GetVaultMarketPositionResponse {
  return GetVaultMarketPositionResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPositionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'loans': ((json['loans'] as Array<any>).map(GetVaultMarketPositionResponseLoansFromJSON)),
    'auctions': ((json['auctions'] as Array<any>).map(GetVaultMarketPositionResponseAuctionsItemFromJSON)),
    'instructions': ((json['instructions'] as Array<any>).map(GetVaultMarketPositionResponseInstructionsFromJSON)),
    'legs': ((json['legs'] as Array<any>).map(GetVaultMarketPositionResponseLegsFromJSON)),
    'splits': ((json['splits'] as Array<any>).map(GetVaultMarketPositionResponseSplitsFromJSON)),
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

export function GetVaultMarketPositionResponseToJSON(value?: GetVaultMarketPositionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'loans': ((value.loans as Array<any>).map(GetVaultMarketPositionResponseLoansToJSON)),
    'auctions': ((value.auctions as Array<any>).map(GetVaultMarketPositionResponseAuctionsItemToJSON)),
    'instructions': ((value.instructions as Array<any>).map(GetVaultMarketPositionResponseInstructionsToJSON)),
    'legs': ((value.legs as Array<any>).map(GetVaultMarketPositionResponseLegsToJSON)),
    'splits': ((value.splits as Array<any>).map(GetVaultMarketPositionResponseSplitsToJSON)),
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

