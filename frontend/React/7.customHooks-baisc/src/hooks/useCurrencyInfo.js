import { useEffect, useState } from "react";

function useGetCurrencyList(currency) {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`,
    )
      .then((res) => res.json()) //fetch send data in string format, so we need to convert it into json format
      .then((res) => setData(Object.keys(res[currency])));
  }, [currency]);
  return data;
}

export default useGetCurrencyList;
