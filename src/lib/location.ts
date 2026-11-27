import { Country, State, City, ICountry, IState, ICity } from 'country-state-city';

export interface CountryOption {
  isoCode: string;
  name: string;
  phonecode: string;
  currency: string;
  flag: string;
  timezone: string;
}

export interface StateOption {
  isoCode: string;
  name: string;
  countryCode: string;
}

export interface CityOption {
  name: string;
  stateCode: string;
  countryCode: string;
}

export function getAllCountries(): CountryOption[] {
  return Country.getAllCountries()
    .map((c: ICountry) => ({
      isoCode: c.isoCode,
      name: c.name,
      phonecode: c.phonecode.startsWith('+') ? c.phonecode : `+${c.phonecode}`,
      currency: c.currency || 'USD',
      flag: c.flag || '',
      timezone: c.timezones?.[0]?.zoneName || 'UTC',
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getCountryByCode(countryCode: string): CountryOption | undefined {
  if (!countryCode) return undefined;
  const c = Country.getCountryByCode(countryCode.toUpperCase());
  if (!c) return undefined;
  return {
    isoCode: c.isoCode,
    name: c.name,
    phonecode: c.phonecode.startsWith('+') ? c.phonecode : `+${c.phonecode}`,
    currency: c.currency || 'USD',
    flag: c.flag || '',
    timezone: c.timezones?.[0]?.zoneName || 'UTC',
  };
}

export function getStatesForCountry(countryCode: string): StateOption[] {
  if (!countryCode) return [];
  return State.getStatesOfCountry(countryCode.toUpperCase())
    .map((s: IState) => ({
      isoCode: s.isoCode,
      name: s.name,
      countryCode: s.countryCode,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getCitiesForLocation(countryCode: string, stateCode?: string): CityOption[] {
  if (!countryCode) return [];
  const raw: ICity[] = stateCode
    ? City.getCitiesOfState(countryCode.toUpperCase(), stateCode)
    : City.getCitiesOfCountry(countryCode.toUpperCase()) || [];

  return raw
    .map((ct) => ({
      name: ct.name,
      stateCode: ct.stateCode,
      countryCode: ct.countryCode,
    }))
    .slice(0, 500);
}
