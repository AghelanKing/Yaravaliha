"use client";

import { useState } from "react";

import provincesData from "@/data/provinces.json";
import citiesData from "@/data/cities.json";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { City, Option, Province } from "@/lib/difintions";

const provinces = (provincesData as Province[]).map((province) => ({
  id: province.id,
  label: province.name,
  value: province.name,
}));

const cities = citiesData as City[];

function ProvinceCitySelect() {
  const [selectedProvince, setSelectedProvince] = useState<Option | null>(null);

  const [selectedCity, setSelectedCity] = useState<Option | null>(null);

  const availableCities: Option[] = selectedProvince
    ? cities
        .filter((city) => city.province_id === selectedProvince.id)
        .map((city) => ({
          id: city.id,
          label: city.name,
          value: city.name,
        }))
    : [];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <input
        type="hidden"
        name="province_id"
        value={selectedProvince?.id ?? ""}
      />

      <input type="hidden" name="city_id" value={selectedCity?.id ?? ""} />
      {/* Province */}
      <div className="flex flex-col gap-2">
        <label className="font-semibold" htmlFor="province">
          استان
        </label>

        <Combobox
          items={provinces}
          value={selectedProvince}
          onValueChange={(value) => {
            setSelectedProvince(value as Option | null);
            setSelectedCity(null);
          }}
          itemToStringValue={(item) => item.value}
          name="province"
        >
          <ComboboxInput
            id="province"
            placeholder="استان را جستجو کنید..."
            className="w-full py-5.5"
          />

          <ComboboxContent>
            <ComboboxEmpty>استانی پیدا نشد.</ComboboxEmpty>

            <ComboboxList>
              {(province) => (
                <ComboboxItem
                  className={"py-3"}
                  key={province.id}
                  value={province}
                >
                  {province.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>

      {/* City */}
      <div className="flex flex-col gap-2">
        <label className="font-semibold" htmlFor="city">
          شهر
        </label>

        <Combobox
          items={availableCities}
          value={selectedCity}
          onValueChange={(value) => setSelectedCity(value as Option | null)}
          itemToStringValue={(item) => item.value}
          disabled={!selectedProvince}
          name="city"
        >
          <ComboboxInput
            id="city"
            placeholder={
              selectedProvince
                ? "شهر را جستجو کنید..."
                : "ابتدا استان را انتخاب کنید"
            }
            className="w-full py-5.5"
          />

          <ComboboxContent>
            <ComboboxEmpty>شهری پیدا نشد.</ComboboxEmpty>

            <ComboboxList>
              {(city) => (
                <ComboboxItem className={"py-3"} key={city.id} value={city}>
                  {city.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  );
}

export default ProvinceCitySelect;
