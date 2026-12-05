import axios from "axios";

const omdb = axios.create({
    baseURL: "https://www.omdbapi.com/",
    params: {
        apikey: import.meta.env.VITE_OMDB_API_KEY
    }
});

export async function searchMovie(searchTerm) {
    const response = await omdb.get("", {
        params: {
            s: searchTerm,
        }
    });
    return response.data
}


    export async function getMovieDetails(fetchMovie) {
    const response = await omdb.get("", {
        params: {
            i: fetchMovie,
        }
    });

    return response.data;
}

export default omdb;