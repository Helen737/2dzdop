const ButtonRedirect = () => {
return ( 
<button type="button" onClick={(e) => {
      e.preventDefault();
      window.location.href='http://localhost:3000/home';
      }}
> Переход на главную</button>
);
}
export default ButtonRedirect;