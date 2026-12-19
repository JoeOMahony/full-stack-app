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

export const addAircraft = async(data) => {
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
    const res =  await fetch(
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
