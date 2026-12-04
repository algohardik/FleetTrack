import { useEffect, useState } from "react";
import { EmptyRow, ErrorState, LoadingState } from "../../components/ui/AsyncState";
import { getVehicleUtilization } from "../../lib/dashboard";
export default function Utilization() {
  const [days, setDays] = useState("30");
  const [region, setRegion] = useState("");
  const [data, setData] = useState();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    getVehicleUtilization(days, region, controller.signal)
      .then(setData)
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [days, region]);
  const selectClass =
    "rounded-md border border-slate-300 bg-white p-2 text-sm dark:border-slate-700 dark:bg-[#171717]";
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111111]">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">Vehicle utilization</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Share of the selected period each vehicle spent on dispatched trips.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="grid gap-1 text-xs font-medium">
            Period
            <select
              className={selectClass}
              value={days}
              onChange={(event) => {
                setLoading(true);
                setError("");
                setDays(event.target.value);
              }}
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </label>
          <label className="grid gap-1 text-xs font-medium">
            Region
            <select
              className={selectClass}
              value={region}
              onChange={(event) => {
                setLoading(true);
                setError("");
                setRegion(event.target.value);
              }}
            >
              <option value="">All regions</option>
              {data?.regions.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {loading ? (
        <LoadingState label="Loading utilization..." />
      ) : error ? (
        <ErrorState message={error} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[570px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <tr>
                <th className="py-3 pr-3">Vehicle</th>
                <th className="px-3">Region</th>
                <th className="px-3 text-right">Trips</th>
                <th className="px-3 text-right">Trip hours</th>
                <th className="pl-3 text-right">Utilization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data?.rows.map((vehicle) => (
                <tr key={vehicle.id}>
                  <th scope="row" className="py-4 pr-3 font-medium">
                    {vehicle.regNumber}
                    <span className="ml-2 font-normal text-slate-500 dark:text-slate-400">
                      {vehicle.name}
                    </span>
                  </th>
                  <td className="px-3">{vehicle.region}</td>
                  <td className="px-3 text-right tabular-nums">{vehicle.trips}</td>
                  <td className="px-3 text-right tabular-nums">{vehicle.hours.toFixed(2)}</td>
                  <td className="pl-3 text-right font-semibold tabular-nums">
                    {vehicle.utilization.toFixed(1)}%
                  </td>
                </tr>
              ))}
              {data?.rows.length === 0 && (
                <EmptyRow colSpan={5} message="No active fleet vehicles match this region." />
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
