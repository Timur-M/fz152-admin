import { authState } from "./authState";
export default async function auth(to, from){
    if (to.meta.requiresAuth) {
        
        let jwt = localStorage.getItem('jwt');

        if(jwt){
            
            let url = import.meta.env.VITE_HOST + '/jwt_check';
            
            let response = await fetch(url,{
                method: 'POST',
                headers: new Headers({'content-type': 'application/json'}),
                body: JSON.stringify({
                    jwt: jwt,
                })
            });

            let result = await response.json(); 

            if(result.status == 'expired'){
                let refresh = localStorage.getItem('refresh');
                if(refresh){
                    
                    let url = import.meta.env.VITE_HOST + '/jwt_refresh';
                    let response = await fetch(url,{
                        method: 'POST',
                        headers: new Headers({'content-type': 'application/json'}),
                        body: JSON.stringify({
                            refresh: refresh,
                            jwt: jwt,
                        })
                    });
                    let refresh_result = await response.json();
                    if (refresh_result.status == 'not_found') return '/login?return='+to.path;
                    localStorage.setItem('jwt',refresh_result.jwt);
                    //localStorage.setItem('refresh',refresh_result.refresh);
                }
            }

            if(result.status == 'not_found'){
                return '/login?return='+to.path
            }

            authState.isAuth = true

        } else {
            return '/login?return='+to.path
        }
    }
}
