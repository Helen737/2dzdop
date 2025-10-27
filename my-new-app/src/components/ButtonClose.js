const ButtonClose = () => {
return ( 
<button type="button" onClick={(e) => {
      e.preventDefault();
      window.close('http://localhost:3000/close');
      }}
> Закрыть окно</button>
);
}
export default ButtonClose;
