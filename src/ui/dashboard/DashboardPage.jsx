import { ALL_CONTINENTS } from '../../core/countries/continents.js';
import { buildKpis } from '../../core/countries/kpi.js';
import { useContinentFilter } from '../../core/countries/useContinentFilter.js';
import { useCountries } from '../../core/countries/useCountries.js';
import { useCountrySort } from '../../core/countries/useCountrySort.js';
import { useFilters } from '../../core/filters/useFilters.js';
import { useCounter } from '../../core/hooks/useCounter.js';
import Counter from '../components/Counter/Counter.jsx';
import FilteredList from '../components/FilteredList/FilteredList.jsx';
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx';
import ThemedSection from '../components/ThemedSection/ThemedSection.jsx';
import Widget from '../components/Widget/Widget.jsx';
import CountriesTable from './CountriesTable/CountriesTable.jsx';
import FiltersForm from './FiltersForm/FiltersForm.jsx';
import KpiRow from './KpiRow/KpiRow.jsx';

export default function DashboardPage() {
  const { register, filters, resetFilters } = useFilters();
  const { countries, stats, loading, error } = useCountries(filters);
  const { sorted, sortKey, direction, toggleSort } = useCountrySort(countries, filters.sort);
  const { continent, setContinent, continents, filtered } = useContinentFilter(countries);
  const days = useCounter(30, { min: 1, max: 365, step: 5 });
  const isEmpty = countries.length === 0;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <h1 className="text-2xl font-bold">Епідемстатистика COVID-19</h1>
          <p className="text-sm text-slate-500">Дані з disease.sh</p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 px-6 py-6">
        <Widget title="Фільтри">
          <FiltersForm register={register} onReset={resetFilters} />
        </Widget>
        <ThemedSection title="Статистика за фільтрами">
          <StatusMessage loading={loading} error={error} empty={isEmpty} emptyText="Нічого не знайдено за фільтрами">
            <KpiRow items={buildKpis(stats)} />
          </StatusMessage>
        </ThemedSection>
        <div className="grid gap-6 md:grid-cols-2">
          <Widget title="Період графіка">
            <Counter
              label="Днів для графіка"
              value={days.value}
              onIncrement={days.increment}
              onDecrement={days.decrement}
              onReset={days.reset}
            />
          </Widget>
          <Widget title="Країни за континентом">
            <StatusMessage loading={loading} error={error} empty={isEmpty} emptyText="Нічого не знайдено за фільтрами">
              <div className="max-h-72 overflow-auto">
                <FilteredList
                  items={filtered}
                  categories={continents}
                  category={continent}
                  allValue={ALL_CONTINENTS}
                  onCategoryChange={setContinent}
                />
              </div>
            </StatusMessage>
          </Widget>
        </div>
        <Widget title="Країни">
          <StatusMessage loading={loading} error={error} empty={isEmpty} emptyText="Нічого не знайдено за фільтрами">
            <CountriesTable countries={sorted} sortKey={sortKey} direction={direction} onSort={toggleSort} />
          </StatusMessage>
        </Widget>
      </main>
    </div>
  );
}
