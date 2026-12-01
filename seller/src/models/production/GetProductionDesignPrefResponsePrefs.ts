import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionDesignSpecResponsePrefsBrief,
  CreateProductionDesignSpecResponsePrefsBriefFromJSON,
  CreateProductionDesignSpecResponsePrefsBriefFromJSONTyped,
  CreateProductionDesignSpecResponsePrefsBriefToJSON,
} from './CreateProductionDesignSpecResponsePrefsBrief.ts';
import {
  CreateProductionDesignSpecResponsePrefsSpec,
  CreateProductionDesignSpecResponsePrefsSpecFromJSON,
  CreateProductionDesignSpecResponsePrefsSpecFromJSONTyped,
  CreateProductionDesignSpecResponsePrefsSpecToJSON,
} from './CreateProductionDesignSpecResponsePrefsSpec.ts';

export interface GetProductionDesignPrefResponsePrefs {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  merchantId: string;
  cosmeticId: string;
  creatorSubjectId: string;
  spec?: CreateProductionDesignSpecResponsePrefsSpec | null;
  physicalOptOut: boolean;
  brief?: CreateProductionDesignSpecResponsePrefsBrief | null;
  physicalLineAt?: Date | null;
}

export function GetProductionDesignPrefResponsePrefsFromJSON(json: any): GetProductionDesignPrefResponsePrefs {
  return GetProductionDesignPrefResponsePrefsFromJSONTyped(json, false);
}

export function GetProductionDesignPrefResponsePrefsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionDesignPrefResponsePrefs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'merchantId': json['merchantId'],
    'cosmeticId': json['cosmeticId'],
    'creatorSubjectId': json['creatorSubjectId'],
    'spec': !exists(json, 'spec') ? undefined : CreateProductionDesignSpecResponsePrefsSpecFromJSON(json['spec']),
    'physicalOptOut': json['physicalOptOut'],
    'brief': !exists(json, 'brief') ? undefined : CreateProductionDesignSpecResponsePrefsBriefFromJSON(json['brief']),
    'physicalLineAt': !exists(json, 'physicalLineAt') ? undefined : (json['physicalLineAt'] === null ? null : new Date(json['physicalLineAt'])),
  };
}

export function GetProductionDesignPrefResponsePrefsToJSON(value?: GetProductionDesignPrefResponsePrefs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'merchantId': value.merchantId,
    'cosmeticId': value.cosmeticId,
    'creatorSubjectId': value.creatorSubjectId,
    'spec': CreateProductionDesignSpecResponsePrefsSpecToJSON(value.spec),
    'physicalOptOut': value.physicalOptOut,
    'brief': CreateProductionDesignSpecResponsePrefsBriefToJSON(value.brief),
    'physicalLineAt': value.physicalLineAt === undefined ? undefined : (value.physicalLineAt === null ? null : value.physicalLineAt.toISOString()),
  };
}

