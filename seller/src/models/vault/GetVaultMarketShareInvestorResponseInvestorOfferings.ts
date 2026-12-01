import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareInvestorResponseInvestorOfferings {
  /**
   * Null = no limit (accredited).
   */
  limitCents?: number | null;
  usedCents: number;
  headroomCents?: number | null;
  source: GetVaultMarketShareInvestorResponseInvestorOfferingsSourceEnum;
  seriesId: string;
  code: string;
}

export enum GetVaultMarketShareInvestorResponseInvestorOfferingsSourceEnum {
  Accredited = 'accredited',
  BrokerDealer = 'broker_dealer',
  Attestation = 'attestation'
}

export function GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSON(json: any): GetVaultMarketShareInvestorResponseInvestorOfferings {
  return GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSONTyped(json, false);
}

export function GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareInvestorResponseInvestorOfferings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'usedCents': json['usedCents'],
    'headroomCents': !exists(json, 'headroomCents') ? undefined : json['headroomCents'],
    'source': json['source'],
    'seriesId': json['seriesId'],
    'code': json['code'],
  };
}

export function GetVaultMarketShareInvestorResponseInvestorOfferingsToJSON(value?: GetVaultMarketShareInvestorResponseInvestorOfferings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limitCents': value.limitCents,
    'usedCents': value.usedCents,
    'headroomCents': value.headroomCents,
    'source': value.source,
    'seriesId': value.seriesId,
    'code': value.code,
  };
}

