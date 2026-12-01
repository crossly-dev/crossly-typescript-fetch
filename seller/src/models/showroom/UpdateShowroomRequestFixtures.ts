import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroomRequestFixtures {
  id: string;
  /**
   * The display apparatus: a space profile slug from GET /showroom/catalog (`sneakers`, `cards_graded`, `*`).
   */
  display: string;
  /**
   * The sign over it, at most 40 characters. Null = the display's own label.
   */
  label: string | null;
  hidden: boolean;
  /**
   * Where it stands on the floor, metres [x, z] (back wall z = 0). Null = laid out automatically.
   */
  position: Array<number> | null;
  /**
   * Yaw in radians. Null = automatic.
   */
  rotation: number | null;
  /**
   * How many units (cases, bays, pages) it has. Null = as many as its stock needs.
   */
  units: number | null;
  /**
   * The holder it stands as (fixtures.ts FIXTURE_HOLDERS; premium ones bought in the cosmetics market). Null = free.
   */
  holder?: string | null;
}

export function UpdateShowroomRequestFixturesFromJSON(json: any): UpdateShowroomRequestFixtures {
  return UpdateShowroomRequestFixturesFromJSONTyped(json, false);
}

export function UpdateShowroomRequestFixturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequestFixtures {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'display': json['display'],
    'label': json['label'],
    'hidden': json['hidden'],
    'position': json['position'],
    'rotation': json['rotation'],
    'units': json['units'],
    'holder': !exists(json, 'holder') ? undefined : json['holder'],
  };
}

export function UpdateShowroomRequestFixturesToJSON(value?: UpdateShowroomRequestFixtures | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'display': value.display,
    'label': value.label,
    'hidden': value.hidden,
    'position': value.position,
    'rotation': value.rotation,
    'units': value.units,
    'holder': value.holder,
  };
}

