import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOfferResponseDataSeries {
  date: string;
  received: number;
  sent: number;
  accepted: number;
  converted: number;
  grossCents: number;
  netProfitCents: number;
}

export function GetAnalyticOfferResponseDataSeriesFromJSON(json: any): GetAnalyticOfferResponseDataSeries {
  return GetAnalyticOfferResponseDataSeriesFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'received': json['received'],
    'sent': json['sent'],
    'accepted': json['accepted'],
    'converted': json['converted'],
    'grossCents': json['grossCents'],
    'netProfitCents': json['netProfitCents'],
  };
}

export function GetAnalyticOfferResponseDataSeriesToJSON(value?: GetAnalyticOfferResponseDataSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'received': value.received,
    'sent': value.sent,
    'accepted': value.accepted,
    'converted': value.converted,
    'grossCents': value.grossCents,
    'netProfitCents': value.netProfitCents,
  };
}

