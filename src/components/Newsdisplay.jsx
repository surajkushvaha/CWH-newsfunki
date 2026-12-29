import React, { useEffect, useState } from "react";
import Newsitems from "./Newsitems";
import "./Newsdisplay.css";
import Loader from "./Loader";
import InfiniteScroll from "react-infinite-scroll-component";

const capitalizeFirstLetter = (string) =>
  string.charAt(0).toUpperCase() + string.slice(1);

const Newsdisplay = ({
  apikey,
  setProgress,
  country = "in",
  pageSize = 8,
  category = "general",
}) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const getPage = async (pageNumber) => {
    const query = new URLSearchParams({
      country,
      category,
      page: pageNumber,
      pageSize,
    });
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?${query}`,
      { headers: { "X-Api-Key": apikey ?? "" } }
    );
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);
    return data;
  };

  useEffect(() => {
    let current = true;
    document.title = `NewsFunki - ${capitalizeFirstLetter(category)}`;
    setProgress(10);
    getPage(1)
      .then((data) => {
        if (!current) return;
        setArticles(data.articles);
        setTotalResults(data.totalResults);
      })
      .catch((e) => current && setError(e.message))
      .finally(() => {
        if (!current) return;
        setLoading(false);
        setProgress(100);
      });
    return () => {
      current = false;
    };
    //eslint-disable-next-line
  }, []);

  const fetchMoreData = async () => {
    try {
      const data = await getPage(page + 1);
      setPage(page + 1);
      setArticles(articles.concat(data.articles));
      setTotalResults(data.totalResults);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div>
      <h1 className="text-primary text-center" style={{ paddingTop: "90px" }}>
        NewsFunki- {capitalizeFirstLetter(category)}
      </h1>
      {loading && <Loader />}
      {error && (
        <div className="container alert alert-danger" role="alert">
          Could not load the news: {error}
        </div>
      )}
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={!error && articles.length < totalResults}
        loader={<Loader />}
      >
        <div className="container">
          <div className="row">
            {articles.map((e) => {
              return (
                <div className="col-md-3" key={e.url}>
                  <Newsitems
                    itemTitle={e.title ? e.title : ""}
                    itemDesc={e.description ? e.description : ""}
                    itemImage={
                      e.urlToImage
                        ? e.urlToImage
                        : "https://placehold.co/286x160?text=No+image"
                    }
                    newsUrl={e.url}
                    publish={e.publishedAt}
                    author={e.author}
                    source={e.source.name}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
};
export default Newsdisplay;
