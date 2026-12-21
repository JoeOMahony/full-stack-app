export const getAircraft = async () => {
    const response = await fetch(
        `http://localhost:8080/api/aircraft`, {
        headers: {
            'Authorization': window.localStorage.getItem('token')
        }
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.msg || 'Failed to fetch aircraft data');
    }
    return response.json();
};

// based on getAircraft()
export const getAircraftById = async (id) => {
    const response = await fetch(
        `http://localhost:8080/api/aircraft/${id}`, {
        headers: {
            'Authorization': window.localStorage.getItem('token')
        }
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.msg || 'Failed to fetch aircraft data');
    }
    return response.json();
};

export const addAircraft = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/aircraft`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.msg || 'Failed to add aircraft');
    }
    return res.json();
};

export const deleteAircraft = async (id) => {
    const res = await fetch(
        `http://localhost:8080/api/aircraft/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.msg || 'Failed to delete aircraft');
    }
    return res;
};

export const updateAircraft = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/aircraft/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.msg || 'Failed to update aircraft');
    }
    return res.json();
};

/* Favaourites page functionality
   Heavily based on the last movies assignment (MovieCard/MoviesContext/cardIcons/etc.) */

// gets all aircraft that are favourited by the user
export const getFavourites = async () => {
    const response = await fetch(
        `http://localhost:8080/api/aircraft/list`, {
        headers: {
            'Authorization': window.localStorage.getItem('token')
        }
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.msg || 'Failed to fetch favourite aircraft list!');
    }
    return response.json();
};

// Add a favourite aircraft
export const addFavourite = async (aircraftId) => {
    const response = await fetch(
        `http://localhost:8080/api/aircraft/list`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify({ aircraftId: aircraftId }) // endpoint takes aircraft ID as an argument in body (endpoint decodes username from token)
        });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.msg || 'Failed to add aircraft with ID "' + aircraftId + '" to the favourites list');
    }
    return response.json();
};

// Update favourites list
export const updateFavourites = async (aircraftIds) => {
    const res = await fetch(
        `http://localhost:8080/api/aircraft/list`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify({ aircraftIds: aircraftIds }) // can take an array of aircraft IDs
        });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.msg || 'Failed to update favourites list with aircraft ID(s): ' + aircraftIds);
    }
    return res.json();
};

export const removeFavourite = async (aircraftId) => {
    const res = await fetch(
        `http://localhost:8080/api/aircraft/list/${aircraftId}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.msg || 'Failed to remove aircraft with ID "' + aircraftId + '" from the favourites list');
    }
    return res.json();
};

// User authentication functionality
export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};
