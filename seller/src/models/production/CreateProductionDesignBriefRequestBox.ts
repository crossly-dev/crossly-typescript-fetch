import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionDesignBriefRequestBox {
  boxType?: string | null;
  dimensions?: string | null;
  exteriorFinish?: string | null;
  exteriorPrint?: string | null;
  interiorPrint?: string | null;
  insert?: string | null;
  closure?: string | null;
  hangtag?: boolean;
  numberedCoa?: boolean;
  extras?: string | null;
  notes?: string | null;
}

export function CreateProductionDesignBriefRequestBoxFromJSON(json: any): CreateProductionDesignBriefRequestBox {
  return CreateProductionDesignBriefRequestBoxFromJSONTyped(json, false);
}

export function CreateProductionDesignBriefRequestBoxFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignBriefRequestBox {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'boxType': !exists(json, 'boxType') ? undefined : json['boxType'],
    'dimensions': !exists(json, 'dimensions') ? undefined : json['dimensions'],
    'exteriorFinish': !exists(json, 'exteriorFinish') ? undefined : json['exteriorFinish'],
    'exteriorPrint': !exists(json, 'exteriorPrint') ? undefined : json['exteriorPrint'],
    'interiorPrint': !exists(json, 'interiorPrint') ? undefined : json['interiorPrint'],
    'insert': !exists(json, 'insert') ? undefined : json['insert'],
    'closure': !exists(json, 'closure') ? undefined : json['closure'],
    'hangtag': !exists(json, 'hangtag') ? undefined : json['hangtag'],
    'numberedCoa': !exists(json, 'numberedCoa') ? undefined : json['numberedCoa'],
    'extras': !exists(json, 'extras') ? undefined : json['extras'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function CreateProductionDesignBriefRequestBoxToJSON(value?: CreateProductionDesignBriefRequestBox | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'boxType': value.boxType,
    'dimensions': value.dimensions,
    'exteriorFinish': value.exteriorFinish,
    'exteriorPrint': value.exteriorPrint,
    'interiorPrint': value.interiorPrint,
    'insert': value.insert,
    'closure': value.closure,
    'hangtag': value.hangtag,
    'numberedCoa': value.numberedCoa,
    'extras': value.extras,
    'notes': value.notes,
  };
}

