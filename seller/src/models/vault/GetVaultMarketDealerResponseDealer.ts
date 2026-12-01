import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDealerResponseDealer {
  status: string;
  businessName?: string | null;
  appliedAt: Date;
  approvedAt?: Date | null;
  revokeReason?: string | null;
}

export function GetVaultMarketDealerResponseDealerFromJSON(json: any): GetVaultMarketDealerResponseDealer {
  return GetVaultMarketDealerResponseDealerFromJSONTyped(json, false);
}

export function GetVaultMarketDealerResponseDealerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDealerResponseDealer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'businessName': !exists(json, 'businessName') ? undefined : json['businessName'],
    'appliedAt': (new Date(json['appliedAt'])),
    'approvedAt': !exists(json, 'approvedAt') ? undefined : (json['approvedAt'] === null ? null : new Date(json['approvedAt'])),
    'revokeReason': !exists(json, 'revokeReason') ? undefined : json['revokeReason'],
  };
}

export function GetVaultMarketDealerResponseDealerToJSON(value?: GetVaultMarketDealerResponseDealer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'businessName': value.businessName,
    'appliedAt': (value.appliedAt.toISOString()),
    'approvedAt': value.approvedAt === undefined ? undefined : (value.approvedAt === null ? null : value.approvedAt.toISOString()),
    'revokeReason': value.revokeReason,
  };
}

