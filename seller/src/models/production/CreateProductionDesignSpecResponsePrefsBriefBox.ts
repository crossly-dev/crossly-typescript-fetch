import { exists, mapValues } from '../../runtime.ts';
/**
 * Full designer control of the box / presentation.
 */
export interface CreateProductionDesignSpecResponsePrefsBriefBox {
  /**
   * 'rigid_magnetic' | 'two_piece_lid' | 'mailer' | 'tube' | 'drawstring' | 'custom'.
   */
  boxType?: string | null;
  dimensions?: string | null;
  /**
   * Exterior finish: matte / soft-touch / gloss / foil-stamped / embossed.
   */
  exteriorFinish?: string | null;
  exteriorPrint?: string | null;
  interiorPrint?: string | null;
  /**
   * Insert: none / foam / tissue / custom_tray / crinkle.
   */
  insert?: string | null;
  /**
   * Closure: magnetic / ribbon / tuck / seal_sticker.
   */
  closure?: string | null;
  hangtag?: boolean | null;
  /**
   * A numbered certificate of authenticity in the box.
   */
  numberedCoa?: boolean | null;
  /**
   * Stickers, thank-you card, dust bag, etc.
   */
  extras?: string | null;
  notes?: string | null;
}

export function CreateProductionDesignSpecResponsePrefsBriefBoxFromJSON(json: any): CreateProductionDesignSpecResponsePrefsBriefBox {
  return CreateProductionDesignSpecResponsePrefsBriefBoxFromJSONTyped(json, false);
}

export function CreateProductionDesignSpecResponsePrefsBriefBoxFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignSpecResponsePrefsBriefBox {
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

export function CreateProductionDesignSpecResponsePrefsBriefBoxToJSON(value?: CreateProductionDesignSpecResponsePrefsBriefBox | null): any {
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

