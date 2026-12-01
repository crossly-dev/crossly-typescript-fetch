import { exists, mapValues } from '../../runtime.ts';
export interface PassportResponseDataDetails {
  /**
   * Overrides the item title on the passport and its labels.
   */
  title?: string | null;
  serial?: string | null;
  condition?: string | null;
  maker?: string | null;
  year?: string | null;
  materials?: string | null;
  notes?: string | null;
}

export function PassportResponseDataDetailsFromJSON(json: any): PassportResponseDataDetails {
  return PassportResponseDataDetailsFromJSONTyped(json, false);
}

export function PassportResponseDataDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportResponseDataDetails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'serial': !exists(json, 'serial') ? undefined : json['serial'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'maker': !exists(json, 'maker') ? undefined : json['maker'],
    'year': !exists(json, 'year') ? undefined : json['year'],
    'materials': !exists(json, 'materials') ? undefined : json['materials'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function PassportResponseDataDetailsToJSON(value?: PassportResponseDataDetails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'serial': value.serial,
    'condition': value.condition,
    'maker': value.maker,
    'year': value.year,
    'materials': value.materials,
    'notes': value.notes,
  };
}

