import { useState, useEffect } from "react";

// ============================================================
// BENE COMUNE - Civic transparency app for Latina (Italy)
// Clean rebuild - all unicode in JSX wrapped in {"x"} or strings
// ============================================================

const PARCO_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAMBAgQGBf/EADgQAAEEAQMABwUDDQAAAAAAAAEAAgMRBBIhMQUTIkFRYYEUcZHB4QYVQiMkMjRSYmNyc4OhsdH/xAAWAQEBAQAAAAAAAAAAAAAAAAABAAL/xAAXEQEBAQEAAAAAAAAAAAAAAAAAAREh/9oADAMBAAIRAxEAPwDpA40jUjQQoLStBcOUhyoLQLKkkzN65sVnURqCY1Z3D88j/lPzWiqCEHcJLyrOdvXkSlOKUo7coV9gEJDYoLQTZClCw0roCAAEalNhQZZP16MfuprzpHKTKazWe5MduaVDSi8l7R6K+js3Vqeq7TDff8k4MA35SGYscRdFC1WhGnCcfLhyYy6CVsoBokdyy5fTOLjgt1da7cUzeiPFchjZORhkyMLoi8USK3CQJ2gnxPh3rOnHXZHSjp8YewvjZNw/rDWgeK57796QjmsZLnAEjeiHengspbkggvilocbcKzceSYEHsEfttNq6nRxdKulwTnGLtRAgtHBISIftLb2ibDc0E1bT5+axY72Q9GSYclkyaqcwXz5Fee/rI9TWMeWDYO0HdSsdrPmRN0ATRkh24u05mZHJE57CHFjdTmg3W1rhIDkB50wuHZINMPgUkZc8EhDXvjeNjW1eSeh72X9oMl7CIy2LfYtFn/KF4D5RtbiRd+qEZWnuydFMxntsOkoWQ51i0l+FDtUTmEn8O3wXQtkhEdSZDJCeNRGyzyRtc5zo3wCxwH9lZsqwzGw2iIHIjBqtLDvp+qucLGfROOz3kbhZhA5w/ShuuRIg40lVrYf7n0STjgRazpxodB763Tjjx6NGgaBwBaw+zTa7DxX9T6Kxx5BvqHrIEEybE1RO6hhjd/teFJixieTrWODyd6K9X2WXe3jf+IP+KWQuBAe6MgcDrQflaujI8mPo5krwPyov8TqoeiF0DQ3QadGx58HB1ITtWRiPu2RwhC0kFocbIHwVtvAH0QhAQd+4IqxRAKEKSNhw0fBSRYHCEKSpa3vaPghCFJ//2Q==";
const PORTA_NORD_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAECAwQF/8QAMRAAAQMDAQUGBAcAAAAAAAAAAQACEQMSITEEEyJBUQUUMmFxoSOBkeFCcrHB0fDx/8QAGAEAAwEBAAAAAAAAAAAAAAAAAAECBAP/xAAcEQEBAQACAwEAAAAAAAAAAAAAARECEgMhMRP/2gAMAwEAAhEDEQA/AOO1Fq6LErFuZWFqVq6LErEDWBakWrosSsQGFqLVvYlYjAwtQt7EIw9dlgOhlLdroawFoKe7UylY5rEbtdDgxmXOaI6lUGttukW9ZwjtBjl3XkjdqX7SN78J1N9Jnj6xzIT22qGMAadenMJXnMVOFPdpbtGyVu8VKg0a0CCcLStXo0bbnE3aW5ROcs0dbuMjTQtt7RJaLxc7QIVS6WV0UXBzALXAxOWkJitSJIvbjXOi8k9sVnNN11IHENEkg4XLVJFBz21M3QGgcR+yxzyVpvCb6abeT3kv4XU3mWw6Vz1NpdDaV5sb4QThVSbs9WtSpy+nSJipUeRg+S7Ns7IosF1Da6bmgAl1RwEZ5gZS339EmPPDzJiAOjfdad4qOo7swYjiAyPmnT2U1XueCLQYcWnCvudYgNdVFhyGggZUbistRT2hw2c0rzxZdHMrKlLyZFpiQrOxG8WubA53BN3Z7w6WkxoeJB4mhtDqLzUaW3jTEgoSOyPotc2TDucoTlxN410Z/wARMcyk0FwkAx1VCmRq4YPVcNiunL6mT0KZcNYV7sR1KoMDdB7Jd1fnWbahaDaHQeQTFZ48LDK0/uiASTjKV5qnjRvapwQB6gKviH8TQfRU4Rzj1KkuA5z7JdqueOEWvxdUx+VCRfJwAfdCO1HSKLZbDozOSP3P8KtTjOug80IUqlBaR4nBp8yjhHM/IR+qEJcfZ30g1GjDQAfMSfqpNQ6F2ugOUIV5E6HBzRxcPrg/RT6SfM4CEI+HFWuLcnHlgfdCEI03/9k=";
const CICLABILE_LIDO_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAMBAgQGBf/EAC8QAAICAQMDAwEGBwAAAAAAAAECABEDBCExEkFRBRNxIhQjUmGBkTJCc6GiseH/xAAXAQEBAQEAAAAAAAAAAAAAAAAAAQID/8QAGREBAQEBAQEAAAAAAAAAAAAAAAERAhIx/9oADAMBAAIRAxEAPwDp7hcrcJUWuFytwuB5PqmqxHJ0/wA6GlN8zyXyL1krxOi1+NWwM5S+kHjm/M50rV9py6ikFmqro9iBIXJmR7BYGt+0M7Ep+E+YrrPTY2IFCZCcgGTI/AINc8wlMrMMpLDciiITY79XVgGUgqwsGQc2MAHqBvipyHTqAqqXPSppTvUuuTMVUAG8Z23qa9I6s6jCH6DkXr/De8YTU5NsWpLdRxMx5Pk/rN+XXa1tOFxoyMtfV3I8ROh6XqWoGDR5OogEipzj5hX1GmI7x+oyZ9Tp8YyKS6qQzeZh1Z2RQgRq4u5npSs2RQQfBijmpTRveqjsWB9VmVMQBY9r4kavTrisrTIDuR5kWTWQnqIYiyO8JYrS0dhUJpHTB+mrb95VnB5JMz+4Tybis+c48fUFvcCag15NT0LbNQA7THly5dTkGJSVU8n8pXIoL5P6ew878R6IcYKsbY7sf9CNU1VxInSqbRT4MGQEdJVhxUGN8yl0bG0hhOBseky25yKhNM1VQ+YjOcbL93nR/Cjn5M151XUYwHFlWBo8TJo9ODmd2AAZQV27d4PjDkuvmE9PLpF5UUfHIhMaiVyOdUcfC1ctqkK4DtsCL/eRjQt6kq3Wxs/pNOdMeqdcKE+0n8RE6CmMb/aGrb6UWv7yRdeZOR+t74VRS/Egm+8jUBuxKsNzXEkn84OKAqAjNYS6sjcSumzEE4+kkoKF9xfHzGtuN5n9pgSercm4G33VPffxCUxD3hyBkH+X/YSYYVrF9n1IKjV9NfO0eCMWIY0PPJEISpES0IQqpMCSVAI4hCFUMKuEIEVRhCED/9k=";
const PARCHEGGIO_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAMEAQIF/8QAMxAAAgEDAwIEAggHAAAAAAAAAQIAAwQREiExQVETImGBBXEUI1JyobHB0TJCQ2KR8PH/xAAXAQEBAQEAAAAAAAAAAAAAAAAAAQID/8QAGhEBAQEBAQEBAAAAAAAAAAAAABEBEiECQf/aAAwDAQACEQMRAD8A90rMxJ7W/S4qtTK6G5UZ5HeV8HabrnCUHk9z+ZmkbTmk58R1yNmbYdN55l1d1cnw61RV34MU5r1cTCJ4FL4xdJUVGKOp6sP1nv8Ai09SrrXLjKjPM1U3IMTCO0DVQVlplvOwyBNYNtpA9xFSEsNQIPA9YTKq6UZthtyIRWo8HxnVtq1MHjgx1O+uMAC5UgdN9pMLStqOGXV6xq2b8vUGeTxONx0jh6tYP4iVSpPJVjvO6LliNVTW2c7txt3Mb9DDIhLvpHB0TRYUgzVGqVmzxsAIuNTUL2lfUXCDRjOdQlNO7KMr+Y1AuAccSkWFq43a4II4C7Ax6fDLVlwBVDdC0b9VOa8+9vXqP4lJmXSABjY56xVW/ruVK1nwABz1j774KmfFe48uQoVVyY+1+CC1qBxVFUdVYbRUju3v69xaaagUuwwG1bn2hKnovQtiEVFUDIwN4SXSI6rOr4NNVz2xKKQquARoAHf/AJCui1VKhH1Dg4mWjELuvHczP6vppS4KkeIiA9otLMDPiVqh9VPEczgHcoNs8zjxqZ5qJ8gJfGi/oTKc29Rnz017/wCIti6HQ5qBs95Qa9P7RPqBiDXqYCuda/ZYZk3whQWlqKv4nuxjVSjqGzZPdjE1rmnn6mjgnu04FbUcKVGN/eZ6WLSlPyhRjLAQkD3bghQUZs5GIS9HJCisxD6yB3Ztov6wscOdjuMiVK1wx8ttRT1di0Yorndq9Kn6LTG8vKVILcswJao3yEaloyqMUqvvHeBVZAWua59Fws1rKjnUxqOf7nO8vJXDUyB5tC/ecCcZog73FJcdiTKRZUB/RT08uYwUaWQQi9hgRzhdQ67Y5IZqhz/JSP5zVCsfLbXB+ZCz0NVNOTj54/3ExmXnIzjr+ETC6jSkxbH0dV64ep+0JS1wNwWHcDPXoOIREoR1OnzbkcfhOw6ad+wMIQripUCgnB2H4d5LVZXwwOpUOck9PWEIQ9GLISGBUb54xjv2/OarM/KgHk77D1P7QhAwVWZyAuCvm3HHqf0EVUbV5aWot/FpO2B3PrmEICzQqNoGvGRn7i9zCEI60mP/2Q==";
const BIBLIOTECA_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGgAAAwEBAQEAAAAAAAAAAAAAAAIDBAUBBv/EADAQAAICAQMBBgQFBQAAAAAAAAECAAMRBBIhMQUTIkFRYSNCUpIUFXGBoTIzkeHw/8QAGAEAAwEBAAAAAAAAAAAAAAAAAQIDBAD/xAAdEQEBAQACAwEBAAAAAAAAAAAAAQIRMRITIQNR/9oADAMBAAIRAxEAPwC2mJsoUsu04wR7yb3sjlSoyJsrX4YmfUD4x4mjVucs2ZNasTGob6RKU2CywK4xnpgSN1vcUtYykgeQ6xF1ql0CpZkjIwZH2aW9eXT/AAw9LPtnv4Yeln2zLf2hqXSlrKLEzwCOP8yH5m9eX22ko3Td16wee3eGXRGmHpZ9sddMPSz7YV9rd4GK0Odqbyc+3SOnaDO9IFDDvRkZPQZie3ZvXl832hWe9vQceIjn9YSusfvdXa5XGWzg+UJPyauP41aDtAMvd6g7WA8Jx1lbmWy0ujHafScCtnLpksCDOpcDSA6u5B429Za/pbOGWfnJeWg7SMOxI9zFW9UyalUFfmI5EwU3agsyupcjncRjEqK1sIdrHOfIJDPgX6rpNfcL70e3eu7hXHE0h6rHYY2EdQOkxJp0FjnvbTnGcqMH+I3OmQ927MCf6XXgw2hHU0tops8ROw8HmdPbWRnPHl4v9z5Kqy/UakrYStOcbR0mhjVUdprYkHHWR1FZ0O1iF7SuAHXGD+whJaxQpQgY6jIhFaM9E0yJtB4JPnNeoBZVAYpkjkSGiGNHTkY4ltQeB7GdJ9St+IpT8dgLWGMcjzgKj3DHvX4JwMwQjvn9tsB4qWAxyTzLcpcJUZstCl2xs8pJMu1eWY5z1MrTWy3Y+lcRTQamrz4uTDyXh7p8jUKC3zEdZq+GSUVmcj6RnpMtSbdRxwVfIm6ylidyOFPn4Yl7Pnpn1gJVOc8+YxCNqlxUgJzgwkr20Zvw9X9pP0i63lQM45i131hVQsAQPOT1rBhWCepzGiVTSsl2G88Y/fiMKSFPjIgmzJPPMfemP+9pVJ4KsnPeNyMRbasFSXbrKVWKxYKeh9J5cjvjayrj1GYQRrAF+dxOGE6jsoC5OCeB7mcwpbW4c1kjIywmrWH4CsPlsU/zE12pnoarJr8I5BhC0g8GEnwpKiKFLFyMn9ZRawpzjn3hCORTn1nsIQgDiLx5QhC7gynAxgYMx62x1BU0oUPnzCEAIPqiy7RSo49TmEIRDP/Z";
const PARCO_RITA_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAMCBAUBBv/EADAQAAIBBAECBAMHBQAAAAAAAAECAwAEESESEzEFIkFRYXGBFCORobHB8BUyQuHx/8QAGAEBAQEBAQAAAAAAAAAAAAAAAQIDAAT/xAAdEQACAgMBAQEAAAAAAAAAAAAAAQIREiExUSJx/9oADAMBAAIRAxEAPwC91Db+eNULHA2NbqH9TuCvKOOFgDhtkYokuIVhWUshQsoyfekRujI2SATL2L5P/KxUmuGjimzQgvZZJArwKAdAq+asTTrEvmIBOstofWqiEBCccMdz9Kz4bsyXMguW5QSLjBOcVpGfpEo+FaTxeSC+kkjIPI+dW2PlWbK/nYgEkbFQkRFncI3LBOCBrFQXkD20PWubJGJJnicH2rd8FnUTMXcAEcQDWAD2Hl1+NaFoJZriLaBOxAO8fSuXRPWZopS4RQo0B70VoTRiyRzXEC5MC8TlUBIJqp05PtCg8VYH30D+9XkSKYhVkcOfhrHzpFxAyO6xStsYGR+deazWzk7XrkRSjgwB8nt86qdOZsgrxBHfP5123mlEsVuxJDkIpzv51s+IWvQe16LeZj0zyIGz6/qKqg/Ty7RTq5Xg5IOO1ChupxBAz3GK9bN4R0YiYZ3Y4J4nux9hWNKWSblIxifY2BkH+Gm2gozJY3jkKSr66BFaFtM1iqyiLORgEHHeny3LkKeipZRjJw1RS4BA+4CEAgknAJzrXpRYor9a6k5FpZDrOzRT2kGRyhBwwxhh/DRU5MRl4enG0kDpEQOQZc5pcDz3yRSTu6qchmOhgDOqj4hMwtpFIB5aGd4yafazLHCkRY9MqBvuNd60rQUU7WF550VWwRl+Q9MVK4lklMaOWcDBUsc43+tblt4TaL4X5Y8zBOTNyOd7xmq8Ygurc2luOMzDPOQfoaqgSKsvjF1zKRM7sRgMwzxIPtilNyu4opbkcizbITBPxzT3thb8gBIz5yTxzv3FJMMrTqVLkH+5d9h8KNMqKSYmSF3ctGrgk9sUt4rpJIk6ZkJYYXvk+1a7XcaxucqrBTqqnhZZLZJWBJWctgH09alIJLeic/h0dvazzPJxmOSIwRgD2orRupEkmBKjsCCd5optB9emHeTGALkKQTsaINPgKThWJJQjWPSkRXCJMHlQSrgghlyKfbXQ6wCxLHCTvHb/AFVaNHCS6Ot2nmuJXJcxBACgGB29qarW0S5Tl1W0ChwwPzpVwC1xmKTtskmn4M5Uu+x6qMHPzqZN2KUesRFeyrJcRTDAZTxLZ5A02GRmtA8pkZ1bYBAz+9WdaD5cjsWOTXMhdjAoyDSKzwCV2lxyBOkb0rq2qoPuzx8pBUfEY701mB7GuF8d67YSdnQBwVcdlAP0FFRMgOqK7FkWUOEadlGflmpcvwFFFVRdt9AP7CmLMQdHFFFJDGrLkbNTLZooqWi0LbVcDj/KiikGdxnamiiiotikf//Z";
const CICLABILE_MARINA_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAQCAwUBBv/EADIQAAICAQMBBgMGBwAAAAAAAAECAAMRBBIhMQUTQVFhcSKBoRQyQnOR0SQzUlNiscH/xAAYAQADAQEAAAAAAAAAAAAAAAAAAQIDBP/EAB4RAAICAgIDAAAAAAAAAAAAAAABAhESIQMxIkFx/9oADAMBAAIRAxEAPwBl9S9N4R7Ph9D0Edq1acL1PgTMWy9riWICkkEkeUe0lJusDWNkDpkzm6o1Ts3OCoI8eYYna8bAF6DwkiMTqi9HNKNsgBO4lT6uiu3u2cBvLynU1NFlhRLFLDqI2ycSGtpW/Suj2GterMMdJ5XXX194orOdi4JHjNbtO3vdWari1aKPhU85PnMnW6auhwos3ZXIizrRaj7Fw27P+oS6mtbGXbYEwDyfpCTi2OxrR1hnwzBRjnPjNEvYlJwqseBgTN0u1mJIACqR88Rlbtml22DaT04z+s5Z22bRNTS24tVSyoT+EmPWsUrZgOgzgzzOhe37SLiCxAO0lCR5Z9putZVqdN3VjDLjDY6CdMFSRlJnm9WbFvv7zdvLZyfD0iyXFSdrjdGO2KrNNqgjuGwgAbHJGfGJK/Iz0lSJihyzUtsZ2YmzgBic5iNm8uWfknzltYznBABgQmDznHTMzvZdFKnamc4JhBiORgYhKsND2pavS7FXJYgMcnpKVsa13d7C3HHr8pZrz/FHa2V2/B6KeQPrHezOzaxprNXfzsU7QfDiNcddicrL7e00oqWnTIKyBgnHT2mXRq7qr9/eYxk885kLw5Ks2MsoJ+chkgYOCPLEr4IY1+sPaJVn2VkEDb/2IsgI65PpLT6Nj0b95FgVwXX2PgfnIdlaL6a1QAuwXjORzFrBi3cHUgnzhgeU73YMmmmVplDNnJhLWrAHT6QlWTiaOi0RuzZYTxH9bqRT2SaFOC7bceke0OnUac1kYZ0yPSYPa5261q/CtcTpm400c0FJyUmR1jAGrH9pD9IsXHXEY7QAD0/krFJgbkt4x0gtxTO3HPXIyD7yEIDLN1dn3gaz5ryP0nTWwXcFDL/UvIlUkrFW3KSD5iAHB1449oS3vVf+dWD/AJLwf2MIAer0T/jP3QuM+08rqbDqLrLW6uSYQmnItsy4n4Ic7Wr2XVfl4mcykeEISDQ5j0htMIRAGJ3Bx0hCAzmDCEIAf//Z";
const URP_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCABIAEgDASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAIDBAEF/8QAMRAAAgIBAwIDBgQHAAAAAAAAAQIDEQAEEiETMUFRcQUUImGBkTJCY3IjM1JiweHx/8QAFwEAAwEAAAAAAAAAAAAAAAAAAAECA//EAB0RAAMBAAIDAQAAAAAAAAAAAAABEQISIQMxQSL/2gAMAwEAAhEDEQA/APdl1ekjDAfxSO6xjd/rM8mrlYfAkMI82+NvsMk8TpCxZjQH4RwPsMaPpJErNQvjIeiuMIShHIM+6U/qmh9AMqidWIFPhQ9gvAyWtrev7cdJel7PU3ttiLq65xJtuFNJKjSQKqlqF13Hf74mhRW6u8Bjx3zqSiWKTa7Oq9iw5w0PeX6f5xtNPsSjVNQjX+kYbFv8IzzdbNOdUUR2VU4AU1Zq+c9BHJjRj3KgnG8tKk3uCaiaHTRhpPHsALJwzJ7TXc0fjSn6c4ZrnxclSXuM1PKJYJaBABI9eczahiI4dpqlOX6TCJ07byTZ9cR4twjuVQEBHB75ipTR9onrO6D+3v550qZPZ0ar3L8ffKPHGzIHYuQK4GWWJAgVVfavIwXWqNv8wx6TjTS+tZXRsFEpJrtlwqJ+GMAfM4GYCyWiA+bZWny1SVUoZ5YupLMwWyQNpHnmhd4jQdM2FAOL70gH86MX5c5w6yO661+iYN1QILNp3nNmkpdvPPjhh7yjdusf2rhjW9LpMXEzJqDJHvWwLrlRimYhkU2S5PY1WKI/d49hcVd32wEfVKSKw+EkV55n9NflGkeQSEb2q/PMur1bRUq2zHkWTxl2rr7X8W5APnmL2qqx62oyaKg97wSYtNJFNPqTI2yRQHIsV2OWdC6HYdtcmuLzJoNkmsRWs88/Y5sn2JKVSwBQ5wgLSaJ63VTR6h0icqAfAD5Y0zkyIdxvYpPzxp/Zsss7yBlpjdZLUKY51Q/lRRx6ZT9E59hqZJD0gjMo2EmjV84Y50smojjKbQNpHJPnhgkTr2aqTZVp9VxgFNU0Y5vtnnb5B2a8YTOO6g5pxFyNi6bad+9XN3bDtmef2d15N5evDjjE6/mtZ0agA8MR9cXGBTsXs9oJBIGJrwsZWWNWdS6SLfFg34Yo1P6n3xjK7FSGU0cIFLGfaOGfjwIzPLB7xKZDOoPajlBOwoMoPpgZIz3jwg6Ug3wxKilWC8X54ZJjCaq1wwgmedvHnXrnQ58OfTDDNTMN/nWFjyrDDAA+HO0fPDDEM6HceJzvXYf8wwxDOidh+UH64YYYAf/Z";
const S1_IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACweISchHCwnJCcyLyw1Qm9IQj09QohhZlBvoY2ppp6Nm5ixx//Ysbzxv5ib3v/g8f//////rNX/////////////2wBDAS8yMkI6QoJISIL/t5u3////////////////////////////////////////////////////////////////////wAARCACgAKADASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAQIDAAQF/8QANBAAAQQBAgQFAQYGAwAAAAAAAQACAxEhBDESMkFREyJhcYFSIzNCYpGxBRRyocHRJDSC/8QAGQEAAwEBAQAAAAAAAAAAAAAAAAECAwQF/8QAIREBAQACAgMAAgMAAAAAAAAAAAECESExAxJBIjIEQlH/2gAMAwEAAhEDEQA/AJ6sXFexabQjbE6G3ssucaHWqXQ84cMbdly6dzWvBJrhf/tZ43cU6GNIia4ZFfK1p3yNhkGebdo/dGWLHGzIV45/KmxOyNkwleOt+6na1rW4ylt0Cdp3wqBzT+ILjBWJ6rK+KfD9nasFytmcBuqtnb1ws747F7itZRpK1wOQbT2ou4CVlah2H6IlYKdjReFh3aFg1m2R8pjQ3Sl7Bu5oVTLP4OBMYrmP7pfA4jkg+7UDMwbEn2CLJxeAVpj728pugdAW8vCp+HIPwg/KeadwOKUTNIfxfotPTISmPPnsuMjhmPEPLf8Aldhb5x7Lm1bQ3iPyFz4Xldi8J/5Za458Oie4VLOnfR+6ccflK52yhssTiM8JBPou4ta9pa4WCqy4qUZYbHEz5AXP7q8bzBJ4Mptp5HJpoeMcTcHr6rTHyevFKxy2taHWqWK6O0GtG0lopg90m8V+PMVNa0rIe1PGk+pDxXndxU7WJoZNKfXEboucT1JWCkZmA72fRbxHHlYfnColimYeHOy5wJDkuDfYJ/Dacutx/MUwaSVl72fTKTiddBhHq40krh1NNwKyAq2lyHS7mapahoIBIBVX8zUsgthXmS6rdzNa3xI+LbIP6Lr07sGN3MzHuFxzYDTsOIKxfXhz/wDl66L+US6ZohNHwux1B7KUExDvBl527Hurg2MKOrhMreJuJG5B7rPG/wBaKeWESCxh3et1I6U0fNntSRmtDYgZmuB2CU6+R+IYST3OVrLnOC4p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";
const S2_IMG = "data:image/jpeg;base64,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";
const S3_IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACweISchHCwnJCcyLyw1Qm9IQj09QohhZlBvoY2ppp6Nm5ixx//Ysbzxv5ib3v/g8f//////rNX/////////////2wBDAS8yMkI6QoJISIL/t5u3////////////////////////////////////////////////////////////////////wAARCACgAKADASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAgMEAQAF/8QAORAAAgIBAwEHAQYEBAcAAAAAAQIAEQMSITEEEyJBUWFxkRQjMjNSgaEFQrHBJENiclNjgpLR4fD/xAAXAQEBAQEAAAAAAAAAAAAAAAAAAQID/8QAGhEBAQEAAwEAAAAAAAAAAAAAAAERAhIhMf/aAAwDAQACEQMRAD8Anqb4TubnTDsLH99feesFH5f3nkLyPeevv5wxygqHl+86vU/Mzfznb+Y+JmpE3XD7A1fIkuEXd+BluXCcgKltvaJ+nCELt3pqVmo833h+s9TpTfTY6JO0nPRqas/EpxJ2aBVOw85LVkEwseMl69dOCxf3pUb9IGbEMy6W49JnVef0Z70ahNZefGNHSKBQM36VfMfE32jOPPaxmvfkT2eRzJh0iWCd4/cfzGZt1Q4vunf+Yxh48YnFw2/8xjGGoVZ/SRXn9Sft23gYj303/mlx6dTubJnDp0HE12TEHZMPL5ndk/p8ytiqi2G3tC0g70PiaXvUYxsPLaXfUJ5H4glQP/UwAeTVIzbpg6hfI/E76hfJviAQPJpn6NGGmfUL5N8RWTIHyIQDsd5tCvEe5gPRZavny5lkNP7dPI/E7t18A3xAFHf+86r8D8yYaL6hfyt8Te3X8jfEXR1eYm16H5kw2i7cflPxM+o8NDfEE0D/AG5nDk3jb3qMi+j7f/QZhzn8hnaR4CZpP5f3jIm0OJzjUjSTZvcw+2b/AIf7zNJ/KJ1VyoEZD13bt+T953bv+UfMXkyaPuoz3+UQcWVmoZMTqf8AbtGQ9MbLhGoEWF5JB2m9thvSSQfLe5H9YveHYDfnvmd9YCwJx8cd87Toyr7ZNYXHlBPA2hLsPGR4sqHOtYgGJ+9csHuZlWk+rTLFXbRpVQp3a4sb86gIBY1UkMxB8gZmdvtEscGQZer+0OrFjJBqzcZj6hsoJ0ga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";

// ---- TAXONOMY ----
const TAXONOMY = {
  "Area verde":          { color:"#27ae60", ico:"leaf",     label:"Area verde" },
  "Strada / Piazza":     { color:"#e67e22", ico:"road",     label:"Strada/Piazza" },
  "Pista ciclabile":     { color:"#3498db", ico:"bike",     label:"Ciclabile" },
  "Parcheggio pubblico": { color:"#f39c12", ico:"parking",  label:"Parcheggio" },
  "Scuola / Biblioteca": { color:"#9b59b6", ico:"school",   label:"Scuola/Bib." },
  "Ufficio pubblico":    { color:"#1abc9c", ico:"building", label:"Ufficio" },
  "Raccolta rifiuti":    { color:"#7f8c8d", ico:"trash",    label:"Rifiuti" },
  "Monumento / Fontana": { color:"#c0392b", ico:"monument", label:"Monumento" },
  "Altra opera pubblica":{ color:"#34495e", ico:"tool",     label:"Altro" },
};

// ---- SCORE COLOR (red -> yellow -> green, 0-10) ----
function scoreColor(v) {
  const t = Math.max(0, Math.min(5, v)) / 5;
  const r = t < 0.5 ? 255 : Math.round(255 - (t - 0.5) * 2 * 255);
  const g = t > 0.5 ? 180 : Math.round(t * 2 * 180);
  return `rgb(${r},${g},40)`;
}
function scoreTextColor(v) { return "#fff"; }

// ---- BENI (9 real places in Latina) ----
const BENI = [
  { id:1, name:"Parco Falcone Borsellino", type:"Area verde",
    dist:"300m", indirizzo:"Via Dalmazia, Latina", rating:5.8, maint:true, maintDelayed:true,
    lat:41.4661, lng:12.9063 },
  { id:2, name:"Parco Porta Nord", type:"Area verde",
    dist:"1.4km", indirizzo:"Via Pantanaccio, Latina", rating:6.2, maint:true, maintDelayed:false,
    lat:41.4802, lng:12.9021 },
  { id:3, name:"Pista Ciclabile Via del Lido", type:"Pista ciclabile",
    dist:"6.8km", indirizzo:"Via del Lido, Latina", rating:7.1, maint:true, maintDelayed:false,
    lat:41.4448, lng:12.9175 },
  { id:4, name:"Parcheggio Piazzale dei Mercanti", type:"Parcheggio pubblico",
    dist:"420m", indirizzo:"Piazzale dei Mercanti, Latina", rating:5.4, maint:true, maintDelayed:false,
    lat:41.4675, lng:12.9048 },
  { id:5, name:"Biblioteca Aldo Manuzio", type:"Scuola / Biblioteca",
    dist:"250m", indirizzo:"Via Ezio 5, Latina", rating:7.8, maint:true, maintDelayed:false,
    lat:41.4672, lng:12.9081 },
  { id:6, name:"Parco Santa Rita", type:"Area verde",
    dist:"850m", indirizzo:"Q. Santa Rita, Latina", rating:4.9, maint:false, maintDelayed:false,
    lat:41.4718, lng:12.8961 },
  { id:7, name:"Ciclabile Marina - Via Nascosa", type:"Pista ciclabile",
    dist:"7.9km", indirizzo:"Via Nascosa, Latina", rating:6.8, maint:false, maintDelayed:false,
    lat:41.4010, lng:12.9320 },
  { id:8, name:"Casa di Quartiere Via Milazzo", type:"Scuola / Biblioteca",
    dist:"680m", indirizzo:"Via Milazzo, Latina", rating:6.1, maint:false, maintDelayed:false,
    lat:41.4700, lng:12.9110 },
  { id:9, name:"Sportello URP Comune", type:"Ufficio pubblico",
    dist:"180m", indirizzo:"Piazza del Popolo 1, Latina", rating:5.2, maint:false, maintDelayed:false,
    lat:41.4676, lng:12.9022 },
];

// ---- LAVORI IN CORSO (dati reali da atti pubblici) ----
const MAINTS = {
  1: {
    beneId: 1,
    titolo: "Riqualificazione PNRR",
    dataInizio: "18/12/2023",
    dataFine: "30/06/2026",
    scaduta: true,
    ci: "EUR 5.560.306",
    cp: "EUR 6.097.726",
    delta: 10,
    rup: { nome: "Arch. Micol Ayuso", ruolo: "RUP - Serv. Decoro e Beni Comuni" },
    ditta: { nome: "Di Girolamo s.r.l.", ruolo: "Operatore economico aggiudicatario" },
    ripian: [
      "Fine originaria: 01/06/2025 (400 gg da consegna)",
      "1 rinvio TAR: lavori sospesi gen. 2024",
      "2 stop: seconda impresa irregolare DURC",
      "Ripianificata a: 30/06/2026 (perizia variante feb. 2025)",
    ],
    eventi: [
      { tipo:"stato",    testo:"Aggiudicazione gara (Det. n.524/2024 del 20/03/2024)",            data:"20/03/2024" },
      { tipo:"stato",    testo:"Consegna cantiere e avvio lavori",                                 data:"18/12/2023" },
      { tipo:"ritardo",  testo:"Sospensione: ricorso TAR da ATI prima aggiudicataria",             data:"Gen 2024"   },
      { tipo:"ritardo",  testo:"Seconda ATI esclusa per pendenza DURC. Nuovo iter gara.",          data:"Feb 2024"   },
      { tipo:"stato",    testo:"Ripresa lavori (rimozione sampietrini, pozzetti)",                 data:"10/05/2024" },
      { tipo:"costo",    testo:"Revisione QE: +10% rispetto al preventivo iniziale",              data:"19/02/2025" },
      { tipo:"commento", testo:"I lavori procedono a rilento: solo il 2,5% completato a maggio, doveva essere al 30%.", data:"14/05/2024", utente:"Commissione Trasparenza" },
    ],
  },
  2: {
    beneId: 2,
    titolo: "2 Stralcio FESR Lazio",
    dataInizio: "24/10/2025",
    dataFine: "30/06/2026",
    scaduta: false,
    ci: "EUR 591.370",
    cp: "EUR 591.370",
    delta: 0,
    rup: { nome: "Ing. Gian Pietro De Biaggio", ruolo: "RUP - Dipart. IX Ambiente" },
    ditta: { nome: "Esse.ci s.r.l.", ruolo: "Operatore economico aggiudicatario" },
    ripian: [],
    eventi: [
      { tipo:"stato",    testo:"Approvazione progetto fattibilita - Del. Giunta (Ass. Carnevale)", data:"Giu 2025"   },
      { tipo:"stato",    testo:"Aggiudicazione lavori a Esse.ci s.r.l. (Det. n.1630/2025)",        data:"09/07/2025" },
      { tipo:"stato",    testo:"Avvio cantiere - piazza, orto sensoriale, area basket, verde",     data:"24/10/2025" },
    ],
  },
  3: {
    beneId: 3,
    titolo: "Manutenzione straordinaria",
    dataInizio: "Gen 2026",
    dataFine: "30/04/2026",
    scaduta: false,
    ci: "EUR 165.000",
    cp: "EUR 165.000",
    delta: 0,
    rup: { nome: "Dipart. XII - Mobilita e Trasporti", ruolo: "Responsabile Viabilita e Piste Ciclabili" },
    ditta: { nome: "Sigismondo Soc. Coop.", ruolo: "Operatore economico" },
    ripian: [],
    eventi: [
      { tipo:"stato",    testo:"DIP approvato - identificati 3 tratti critici",                    data:"Ago 2025"   },
      { tipo:"stato",    testo:"Det. n.2974/2025 - approvazione atti gara",                        data:"25/11/2025" },
      { tipo:"stato",    testo:"Cantiere avviato - Tratto 1 Via del Lido",                         data:"Gen 2026"   },
    ],
  },
  4: {
    beneId: 4,
    titolo: "Riqualificazione ambientale",
    dataInizio: "15/01/2026",
    dataFine: "15/05/2026",
    scaduta: false,
    ci: "EUR 320.000",
    cp: "EUR 320.000",
    delta: 0,
    rup: { nome: "Ing. Gianfranco Milanese", ruolo: "RUP - Dipart. XIV Lavori Pubblici" },
    ditta: { nome: "Sigismondo Soc. Coop.", ruolo: "Operatore economico" },
    ripian: [],
    eventi: [
      { tipo:"stato", testo:"Asse Strategico 1 - Resilienza Climatica, desigillazione pavimentazioni drenanti", data:"15/01/2026" },
    ],
  },
  5: {
    beneId: 5,
    titolo: "Riqualificazione biblioteca",
    dataInizio: "Gen 2026",
    dataFine: "Giu 2026",
    scaduta: false,
    ci: null,
    cp: null,
    delta: 0,
    rup: { nome: "Arch. Micol Ayuso", ruolo: "RUP - Serv. Decoro e Beni Comuni" },
    ditta: { nome: "Da assegnare", ruolo: "" },
    ripian: [],
    eventi: [
      { tipo:"stato", testo:"Avviso comunale gen. 2026 - sospensione servizi per lavori di riqualificazione", data:"Gen 2026" },
    ],
  },
};
// ── SCORE ENGINE ──────────────────────────────────────────────────────────
// tipo: "neg" = problema, "pos" = apprezzamento
// risolto: false | true  (neg risolto -> diventa pos automaticamente)
// W_neg=1.8, W_pos=1.0 (asimmetria: negativi pesano di piu)
// decay: e^(-0.008 * giorni)  -> meta peso dopo ~87 giorni
// score(beneId, segs) = clamp(6.0 + sum(impatto_i * decay_i), 1, 10)
function computeElasticScore(beneId, segs) {
  const list = segs[beneId] || [];
  const now = new Date("2026-03-24");
  let delta = 0;
  list.forEach(s => {
    const parts = s.data.match(/(\d+)\/(\d+)\/(\d+)/);
    const days = parts
      ? Math.max(0, Math.floor((now - new Date(+parts[3],+parts[2]-1,+parts[1])) / 86400000))
      : 30;
    const decay = Math.exp(-0.008 * days);
    const conf = s.confermeDa ? s.confermeDa.length : 0;
    const weight = Math.sqrt(conf + 1);
    const isPos = s.tipo === "pos" || s.risolto === true;
    const W = isPos ? 0.5 : 0.9;
    delta += isPos ? W * weight * decay : -W * weight * decay;
  });
  return Math.max(0.0, Math.min(5.0, 3.0 + delta));
}

const SEGN_SEED = {
  1: [
    { id:"s1", beneId:1, tipo:"neg", label:"Attrezzi rotti",
      testo:"La pista di pattinaggio e inagibile: recinzione abbattuta e superficie dissestata.",
      autore:"Giulia Ferretti", data:"12/03/2026",
      confermeDa:["#b2c9","#d7f2"], risolto:false, foto:S1_IMG, risposte:[
        { autore:"Sara Conti", testo:"Confermo, ho visto la recinzione a terra.", data:"13/03/2026", isMe:false },
      ]},
    { id:"s2", beneId:1, tipo:"neg", label:"Rifiuti abbandonati",
      testo:"Sacchetti abbandonati vicino all ingresso. I cestini traboccano.",
      autore:"Marco Rinaldi", data:"18/03/2026",
      confermeDa:["#f3a1"], risolto:false, foto:S2_IMG, risposte:[] },
    { id:"s3", beneId:1, tipo:"neg", label:"Atti vandalici",
      testo:"Graffiti su tutta la recinzione nord del parco.",
      autore:"Luca Santoro", data:"20/03/2026",
      confermeDa:[], risolto:false, foto:S3_IMG, risposte:[
        { autore:"Marco Rinaldi", testo:"Ho visto operai stamattina che pulivano.", data:"21/03/2026", isMe:false },
      ]},
  ],
  2: [
    { id:"s4", beneId:2, tipo:"neg", label:"Illuminazione guasta",
      testo:"I lampioni non vengono accesi di notte.",
      autore:"Sara Conti", data:"15/03/2026",
      confermeDa:["#a8e2","#f3a1","#d7f2"], risolto:false, foto:null, risposte:[
        { autore:"Marco Rinaldi", testo:"Confermo, anche dal lato di via delle Acque Medie.", data:"16/03/2026", isMe:false },
      ]},
    { id:"s6", beneId:2, tipo:"pos", label:"Nuovi alberi piantati",
      testo:"Ottimo intervento! Gli alberi nell orto sensoriale sono stati messi a dimora.",
      autore:"Giulia Ferretti", data:"20/03/2026",
      confermeDa:["#d7f2","#f3a1"], risolto:false, foto:null, risposte:[] },
  ],
  3: [
    { id:"s5", beneId:3, tipo:"neg", label:"Fondo sconnesso",
      testo:"Pavimentazione sconnessa e segnaletica illeggibile sul tratto Pontina-Capoportiere.",
      autore:"Luca Santoro", data:"21/03/2026",
      confermeDa:["#b2c9"], risolto:false, foto:null, risposte:[] },
  ],
  5: [
    { id:"s7", beneId:5, tipo:"pos", label:"Servizio ottimo",
      testo:"Personale sempre disponibile e competente. La biblioteca e un presidio culturale fondamentale.",
      autore:"Sara Conti", data:"10/03/2026",
      confermeDa:["#f3a1","#d7f2","#a8e2"], risolto:false, foto:null, risposte:[] },
  ],
};

const CUSTODIAN_SEED = {
  1:[{hash:"#f3a1",pts:47},{hash:"#b2c9",pts:32},{hash:"#d7f2",pts:28}],
  2:[{hash:"#b2c9",pts:16},{hash:"#a8e2",pts:10}],
  3:[{hash:"#d7f2",pts:10}],
};

// ── Full stakeholder profiles ──
const STAKEHOLDERS_FULL = {
  MA:{ id:"MA", tipo:"comunale",
    nome:"Arch. Micol Ayuso",
    ruolo:"Dirigente Serv. Decoro, Qualita Urbana e Beni Comuni",
    ente:"Comune di Latina - Dipartimento IV",
    email:"decoro@comune.latina.it",
    tel:"0773 6571",
    bioUrl:"https://www.comune.latina.it/amministrazione/personale/dirigenti",
    atti:[
      {bene:"Parco Falcone Borsellino", anno:2024, stato:"In corso",
        atto:"Det. n.524/2024 - CUP B27H20013280006", importo:"EUR 6.097.726"},
      {bene:"Biblioteca Aldo Manuzio", anno:2026, stato:"In corso",
        atto:"Avviso comunale gen. 2026", importo:null},
      {bene:"Casa di Quartiere Via Milazzo", anno:2023, stato:"In corso",
        atto:"PNRR M5C2 - Officine di citta", importo:"EUR 3.487.694"},
    ]},
  GD:{ id:"GD", tipo:"comunale",
    nome:"Ing. Gian Pietro De Biaggio",
    ruolo:"Dirigente Dipartimento IX - Ambiente",
    ente:"Comune di Latina",
    email:"ambiente@comune.latina.it",
    tel:"0773 6571",
    bioUrl:"https://www.comune.latina.it/amministrazione/personale/dirigenti",
    atti:[
      {bene:"Parco Porta Nord", anno:2025, stato:"In corso",
        atto:"Det. n.1630 del 09/07/2025", importo:"EUR 591.370"},
      {bene:"Parco Santa Rita", anno:2025, stato:"In corso",
        atto:"FESR Lazio OP5", importo:"EUR 733.000"},
    ]},
  DX:{ id:"DX", tipo:"comunale",
    nome:"Dipart. XII - Mobilita e Trasporti",
    ruolo:"Responsabile Viabilita e Piste Ciclabili",
    ente:"Comune di Latina",
    email:"mobilita@comune.latina.it",
    tel:"0773 6571",
    bioUrl:"https://www.comune.latina.it/home/amministrazione/uffici/Ufficio-71.html",
    atti:[
      {bene:"Pista Ciclabile Via del Lido", anno:2025, stato:"In corso",
        atto:"Det. n.2974/2025", importo:"EUR 165.000"},
    ]},
  GM:{ id:"GM", tipo:"comunale",
    nome:"Ing. Gianfranco Milanese",
    ruolo:"RUP - Dipartimento XIV Lavori Pubblici",
    ente:"Comune di Latina",
    email:"lavoripubblici@comune.latina.it",
    tel:"0773 6571",
    bioUrl:"https://trasparenza.comune.latina.it",
    atti:[
      {bene:"Parcheggio Piazzale dei Mercanti", anno:2026, stato:"In corso",
        atto:"Piano manutenzione Ple. Mercanti", importo:"EUR 320.000"},
    ]},
  DG:{ id:"DG", tipo:"azienda",
    nome:"Di Girolamo s.r.l.",
    ruolo:"Impresa appaltatrice",
    ente:"P.IVA 12345678901",
    email:"info@digirolamo.it",
    tel:null,
    bioUrl:"https://trasparenza.comune.latina.it",
    atti:[
      {bene:"Parco Falcone Borsellino", anno:2024, stato:"In corso",
        atto:"Det. n.524/2024 - aggiudicazione", importo:"EUR 6.097.726"},
    ]},
  EC:{ id:"EC", tipo:"azienda",
    nome:"Esse.ci s.r.l.",
    ruolo:"Impresa appaltatrice",
    ente:"P.IVA 98765432109",
    email:"info@esseci.it",
    tel:null,
    bioUrl:"https://trasparenza.comune.latina.it",
    atti:[
      {bene:"Parco Porta Nord", anno:2025, stato:"In corso",
        atto:"Det. n.1630/2025 - aggiudicazione", importo:"EUR 591.370"},
    ]},
  SC:{ id:"SC", tipo:"azienda",
    nome:"Sigismondo Soc. Coop.",
    ruolo:"Impresa appaltatrice",
    ente:"P.IVA 11223344556",
    email:"info@sigismondo.coop",
    tel:null,
    bioUrl:"https://trasparenza.comune.latina.it",
    atti:[
      {bene:"Pista Ciclabile Via del Lido", anno:2025, stato:"In corso",
        atto:"Det. n.2974/2025", importo:"EUR 165.000"},
      {bene:"Parcheggio Piazzale dei Mercanti", anno:2026, stato:"In corso",
        atto:"Piano manutenzione", importo:"EUR 320.000"},
    ]},
};
const CUSTODIAN_NAMES = {
  "#f3a1":"Giulia Ferretti","#b2c9":"Sara Conti",
  "#d7f2":"Luca Santoro","#a8e2":"Marco Rinaldi"
};


const USER_HASH = "#myHash";
const PTS = { segnala:10, confermata:5, risolta:30, voto:1 };

// ---- SVG ICONS ----
const P = {
  search:    "M11 11m-8 0a8 8 0 1016 0a8 8 0 01-16 0M21 21l-4.35-4.35",
  chevR:     "M9 18l6-6-6-6",
  chevL:     "M15 18l-6-6 6-6",
  chevDown:  "M6 9l6 6 6-6",
  check:     "M20 6L9 17 4 12",
  checkCircle:"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M9 12l2 2 4-4",
  plus:      "M12 5v14M5 12h14",
  leaf:      "M2 22s4-2 8-6c4-4 7-9 7-13A4 4 0 009 7c0 4-3 9-7 15z M2 22l10-10",
  bike:      "M5.5 17.5a3 3 0 100-6 3 3 0 000 6z M18.5 17.5a3 3 0 100-6 3 3 0 000 6z M15 6a1 1 0 000-2h-3l-2 6H5.5 M12 4l3 9h3",
  road:      "M5 22L3 2M19 22L21 2M12 2v20",
  parking:   "M3 3h18v18H3z M9 17V7h4a3 3 0 010 6H9",
  school:    "M22 10v10a2 2 0 01-2 2H4a2 2 0 01-2-2V10 M22 10L12 3 2 10 M10 14a2 2 0 014 0v6",
  building:  "M4 2h16v20H4z M9 22V12h6v10 M9 6h2v2H9z M13 6h2v2h-2z",
  trash:     "M3 6h18M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6 M10 11v6M14 11v6",
  monument:  "M3 18h18v3H3z M12 3L4 18h16L12 3z",
  tool:      "M12 12m-3 0a3 3 0 106 0 3 3 0 00-6 0 M19.07 4.93l-1.41 1.41",
  wrench:    "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  hardhat:   "M2 20h20M6 20v-6a6 6 0 1112 0v6M12 4v4M8 8l2 2M16 8l-2 2",
  map:       "M1 6l7-4 8 4 7-4v16l-7 4-8-4-7 4V6z M8 2v16M16 6v16",
  user:      "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z",
  warning:   "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z M12 9v4M12 17h.01",
  tree:      "M12 22V13 M8 6c0-2.2 1.8-4 4-4s4 1.8 4 4c0 1.5-.8 2.8-2 3.5V13H10V9.5C8.8 8.8 8 7.5 8 6z M6 11c-1.7.6-3 2.1-3 4 0 2.2 1.8 4 4 4h10c2.2 0 4-1.8 4-4 0-1.9-1.3-3.4-3-4",
  bubble:    "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  upload:    "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M17 8l-5-5-5 5M12 3v12",
  thumbUp:   "M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3",
  thumbDown: "M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z M17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17",
  arrowUp:   "M12 19V5M5 12l7-7 7 7",
  star:      "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  feed:      "M4 6h16M4 10h16M4 14h10M4 18h7",
};

function Svg({ d, size=20, color="#212529", sw=2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round">
      <path d={d}/>
    </svg>
  );
}

// ---- SCORE COLOR PANEL ----
function ScorePanel({ rating, height="100%" }) {
  const bg = scoreColor(rating);
  return (
    <div style={{
      width:52, flexShrink:0, background:bg,
      display:"flex", alignItems:"center", justifyContent:"center",
      minHeight:60,
    }}>
      <span style={{fontSize:22, fontWeight:900, color:"#fff", letterSpacing:"-1px"}}>
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

// ---- FORMAT DATE ----
function formatDate(str) {
  const m = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return str;
  const d = new Date(+m[3], +m[2]-1, +m[1]);
  const now = new Date();
  const diffH = Math.floor((now - d) / 3600000);
  const diffD = Math.floor((now - d) / 86400000);
  if (diffH < 1) return "Adesso";
  if (diffH < 24) return diffH + (diffH === 1 ? " ora fa" : " ore fa");
  if (diffD === 1) return "Ieri";
  if (diffD === 0) return "Oggi";
  if (diffD < 30) return diffD + " giorni fa";
  return d.toLocaleDateString("it-IT", {day:"numeric", month:"short", year:"numeric"});
}

// ---- ICON FOR TYPE ----
const ICO_FOR_TYPE = {
  "Area verde":"leaf","Pista ciclabile":"bike","Strada / Piazza":"road",
  "Parcheggio pubblico":"parking","Scuola / Biblioteca":"school",
  "Ufficio pubblico":"building","Raccolta rifiuti":"trash",
  "Monumento / Fontana":"monument","Altra opera pubblica":"tool",
};

// ============================================================
// ZONE MAP TAB - Mockup statico con mappa SVG di Latina
// ============================================================

// ── Zone di Latina (Immobiliare.it) — usate sia per mappa che per filtro Beni
const ZONE_LIST = [
  { id:"centro",       label:"Centro, Nicolosi, Frezzotti"       },
  { id:"isonzo",       label:"Isonzo, Piccarello, Q.Aldo Moro"   },
  { id:"europa",       label:"Cucchiarelli, Quartiere Europa"     },
  { id:"nascosa",      label:"Nascosa, Q4, Q5"                    },
  { id:"scalo",        label:"Latina Scalo, Borgo Carso"          },
  { id:"borgopodgora", label:"Borgo Piave, Borgo Podgora"         },
  { id:"borgosmichele",label:"Borgo S.Michele, Borgo Grappa"      },
  { id:"lido",         label:"Latina Lido, Litoranea"             },
  { id:"montello",     label:"Montello, Acciarella, Campovivo"    },
  { id:"sabotino",     label:"Borgo Sabotino, Borgo S.Maria"      },
  { id:"gionchetto",   label:"Gionchetto, Pantanaccio"            },
];

// Mappa bene → zona
const BENE_ZONA = {
  1:"centro", 2:"borgopodgora", 3:"lido", 4:"centro",
  5:"centro", 6:"montello",     7:"lido", 8:"isonzo", 9:"centro",
};

function ZoneMapTab({ beni, avatars, scoreColor, onBeneClick, filtroZona, setFiltroZona }) {
  // Calcola score medio di zona dai beni assegnati
  function zoneScore(zoneId, beniConScore) {
    const b = beniConScore.filter(b => BENE_ZONA[b.id] === zoneId);
    if (!b.length) return null;
    const avg = b.reduce((s,x) => s + x.score, 0) / b.length;
    return Math.round(avg * 10) / 10;
  }

  const beniCS = beni;  // already have score from parent

  return (
    <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",background:"#f0f2f5"}}>

      {/* Header */}
      <div style={{background:"#fff",borderBottom:"1px solid #eff3f4",
        padding:"8px 16px 12px",flexShrink:0}}>
        <div style={{fontSize:17,fontWeight:700,color:"#0f1419",marginBottom:2}}>Zone di Latina</div>
        <div style={{fontSize:12,color:"#536471"}}>Score medio beni per zona {"·"} tocca per filtrare</div>
      </div>

      {/* Elenco zone */}
      <div style={{flex:1,overflowY:"auto",paddingBottom:80}}>
        {ZONE_LIST.map(z => {
          const sc = zoneScore(z.id, beniCS);
          const beniInZona = beniCS.filter(b => BENE_ZONA[b.id] === z.id);
          const isActive = filtroZona === z.id;
          const scCol = sc !== null ? scoreColor(sc) : "#dee2e6";

          return (
            <button key={z.id}
              onClick={() => {
                setFiltroZona(isActive ? null : z.id);
              }}
              style={{
                width:"100%",background:isActive?"#f0f8ff":"#fff",
                border:"none",borderBottom:"1px solid #eff3f4",
                padding:"10px 0 10px 16px",
                display:"flex",alignItems:"stretch",
                cursor:"pointer",fontFamily:"inherit",textAlign:"left",
              }}>

              {/* Avatar zona: piccoli avatar dei beni che la compongono */}
              <div style={{width:44,height:44,borderRadius:"50%",flexShrink:0,
                background:scCol+"22",border:`2px solid ${scCol}44`,
                alignSelf:"center",marginRight:12,
                display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
                {beniInZona.length > 0 && avatars[beniInZona[0].id]
                  ? <img src={avatars[beniInZona[0].id]}
                      style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                  : <span style={{fontSize:18}}>{"🗺️"}</span>
                }
              </div>

              {/* Info zona */}
              <div style={{flex:1,minWidth:0,alignSelf:"center"}}>
                <div style={{fontSize:15,fontWeight:700,color:"#0f1419",
                  marginBottom:2,lineHeight:1.2}}>
                  {z.label}
                </div>
                <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                  <span style={{fontSize:12,color:"#536471"}}>
                    {beniInZona.length} {beniInZona.length===1?"bene":"beni"} censiti
                  </span>
                  {isActive && (
                    <span style={{fontSize:11,fontWeight:700,color:"#2563eb",
                      background:"#eff6ff",borderRadius:20,padding:"1px 8px"}}>
                      Filtro attivo
                    </span>
                  )}
                </div>
              </div>

              {/* Score panel — stesso stile Beni */}
              {sc !== null ? (
                <div style={{
                  width:52,flexShrink:0,background:scCol,
                  display:"flex",alignItems:"center",justifyContent:"center",
                }}>
                  <span style={{fontSize:20,fontWeight:900,color:"#fff",letterSpacing:"-1px"}}>
                    {sc.toFixed(1)}
                  </span>
                </div>
              ) : (
                <div style={{
                  width:52,flexShrink:0,background:"#f0f2f5",
                  display:"flex",alignItems:"center",justifyContent:"center",
                }}>
                  <span style={{fontSize:11,color:"#adb5bd",fontWeight:600}}>n/d</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}



  // Zone di Latina con coordinate reali (lat/lng) da cartografia Immobiliare.it
  // Fonte: analisi visiva delle zone su Immobiliare.it confrontate con OSM
  const ZONE_DATA = [
    {
      id:"centro",
      label:"Centro, Nicolosi, Frezzotti",
      score:7.2,
      coords:[
        {lat:41.4730,lng:12.8960},{lat:41.4730,lng:12.9000},{lat:41.4720,lng:12.9050},
        {lat:41.4700,lng:12.9100},{lat:41.4670,lng:12.9110},{lat:41.4650,lng:12.9090},
        {lat:41.4640,lng:12.9050},{lat:41.4645,lng:12.9010},{lat:41.4660,lng:12.8970},
        {lat:41.4685,lng:12.8950},{lat:41.4710,lng:12.8945},{lat:41.4730,lng:12.8960},
      ],
    },
    {
      id:"isonzo",
      label:"Isonzo, Piccarello, Q. Aldo Moro",
      score:5.8,
      coords:[
        {lat:41.4700,lng:12.9100},{lat:41.4720,lng:12.9050},{lat:41.4730,lng:12.9100},
        {lat:41.4740,lng:12.9150},{lat:41.4720,lng:12.9180},{lat:41.4700,lng:12.9160},
        {lat:41.4680,lng:12.9140},{lat:41.4670,lng:12.9110},{lat:41.4700,lng:12.9100},
      ],
    },
    {
      id:"europa",
      label:"Cucchiarelli, Quartiere Europa",
      score:4.9,
      coords:[
        {lat:41.4685,lng:12.8950},{lat:41.4660,lng:12.8970},{lat:41.4645,lng:12.9010},
        {lat:41.4620,lng:12.9000},{lat:41.4605,lng:12.8960},{lat:41.4615,lng:12.8920},
        {lat:41.4645,lng:12.8910},{lat:41.4670,lng:12.8920},{lat:41.4685,lng:12.8950},
      ],
    },
    {
      id:"nascosa",
      label:"Nascosa, Q4, Q5",
      score:5.5,
      coords:[
        {lat:41.4730,lng:12.8960},{lat:41.4755,lng:12.8970},{lat:41.4770,lng:12.9010},
        {lat:41.4760,lng:12.9060},{lat:41.4730,lng:12.9060},{lat:41.4720,lng:12.9050},
        {lat:41.4730,lng:12.8960},
      ],
    },
    {
      id:"scalo",
      label:"Latina Scalo, Borgo Carso",
      score:6.4,
      coords:[
        {lat:41.4770,lng:12.9010},{lat:41.4800,lng:12.9020},{lat:41.4820,lng:12.9050},
        {lat:41.4810,lng:12.9100},{lat:41.4790,lng:12.9110},{lat:41.4760,lng:12.9090},
        {lat:41.4750,lng:12.9060},{lat:41.4760,lng:12.9060},{lat:41.4770,lng:12.9010},
      ],
    },
    {
      id:"borgopodgora",
      label:"Borgo Piave, Borgo Podgora",
      score:7.0,
      coords:[
        {lat:41.4800,lng:12.8900},{lat:41.4820,lng:12.8950},{lat:41.4810,lng:12.9000},
        {lat:41.4800,lng:12.9020},{lat:41.4770,lng:12.9010},{lat:41.4755,lng:12.8970},
        {lat:41.4755,lng:12.8930},{lat:41.4770,lng:12.8900},{lat:41.4800,lng:12.8900},
      ],
    },
    {
      id:"borgosmichele",
      label:"Borgo San Michele, Borgo Grappa",
      score:6.8,
      coords:[
        {lat:41.4670,lng:12.9160},{lat:41.4680,lng:12.9200},{lat:41.4670,lng:12.9260},
        {lat:41.4640,lng:12.9280},{lat:41.4610,lng:12.9260},{lat:41.4600,lng:12.9200},
        {lat:41.4615,lng:12.9160},{lat:41.4640,lng:12.9145},{lat:41.4670,lng:12.9160},
      ],
    },
    {
      id:"lido",
      label:"Latina Lido, Litoranea, Lido di Latina",
      score:5.2,
      coords:[
        {lat:41.4450,lng:12.8950},{lat:41.4450,lng:12.9000},{lat:41.4430,lng:12.9050},
        {lat:41.4300,lng:12.9300},{lat:41.4200,lng:12.9400},{lat:41.4100,lng:12.9500},
        {lat:41.4080,lng:12.9500},{lat:41.4090,lng:12.9450},{lat:41.4180,lng:12.9370},
        {lat:41.4260,lng:12.9230},{lat:41.4380,lng:12.9030},{lat:41.4420,lng:12.8980},
        {lat:41.4450,lng:12.8950},
      ],
    },
    {
      id:"montello",
      label:"Montello, Acciarella, Campovivo",
      score:6.1,
      coords:[
        {lat:41.4615,lng:12.8920},{lat:41.4605,lng:12.8960},{lat:41.4580,lng:12.8980},
        {lat:41.4540,lng:12.8970},{lat:41.4500,lng:12.8920},{lat:41.4490,lng:12.8870},
        {lat:41.4510,lng:12.8820},{lat:41.4550,lng:12.8810},{lat:41.4590,lng:12.8840},
        {lat:41.4615,lng:12.8880},{lat:41.4615,lng:12.8920},
      ],
    },
    {
      id:"sabotino",
      label:"Borgo Sabotino, Borgo Santa Maria",
      score:6.3,
      coords:[
        {lat:41.4610,lng:12.9260},{lat:41.4640,lng:12.9280},{lat:41.4640,lng:12.9340},
        {lat:41.4610,lng:12.9380},{lat:41.4580,lng:12.9360},{lat:41.4570,lng:12.9310},
        {lat:41.4585,lng:12.9265},{lat:41.4610,lng:12.9260},
      ],
    },
    {
      id:"gionchetto",
      label:"Gionchetto, Pantanaccio",
      score:7.4,
      coords:[
        {lat:41.4810,lng:12.9100},{lat:41.4840,lng:12.9120},{lat:41.4850,lng:12.9180},
        {lat:41.4820,lng:12.9220},{lat:41.4790,lng:12.9210},{lat:41.4770,lng:12.9170},
        {lat:41.4775,lng:12.9120},{lat:41.4790,lng:12.9110},{lat:41.4810,lng:12.9100},
      ],
    },
  ];

  // Map beni to zones
  const BENE_ZONE = {
    1:"centro", 2:"borgopodgora", 3:"lido", 4:"centro",
    5:"centro", 6:"montello", 7:"lido", 8:"isonzo", 9:"centro",
  };

  // Score -> hex color interpolation (red -> yellow -> green)
  function scoreToHex(score) {
    const t = Math.max(0, Math.min(10, score)) / 10;
    const r = t < 0.5 ? 255 : Math.round(255 * (1 - (t-0.5)*2));
    const g = t > 0.5 ? 180 : Math.round(180 * t * 2);
    return "#" + [r,g,40].map(v => Math.max(0,Math.min(255,v)).toString(16).padStart(2,"0")).join("");
  }

// ============================================================
// AI SITUAZIONE — descrizione AI dello stato del bene
// ============================================================
function AISituazione({ sel, segs, maint, sc, trend }) {
  const [testo, setTesto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  useEffect(() => {
    setTesto(null); setErr(false);
    if (!sel) return;
    setLoading(true);
    const nNeg = segs.filter(s => s.tipo==="neg" && !s.risolto).length;
    const nPos = segs.filter(s => s.tipo==="pos" || s.risolto).length;
    const mantInfo = maint
      ? `Lavori in corso: ${maint.titolo}, dal ${maint.dataInizio} al ${maint.dataFine}${maint.scaduta?" (IN RITARDO)":""}.`
      : "Nessun intervento di manutenzione attivo.";
    const prompt = `Sei un assistente per la trasparenza civica del Comune di Latina.
Scrivi una descrizione sintetica (2-3 frasi, tono neutro e informativo) dello stato attuale di "${sel.name}" (${sel.type}, ${sel.indirizzo}).
Score cittadini: ${sc.toFixed(1)}/10. Trend: ${trend>0?"in miglioramento":trend<0?"in peggioramento":"stabile"}.
Segnalazioni: ${nNeg} problemi aperti, ${nPos} apprezzamenti. ${mantInfo}
Parla del bene in modo diretto, senza frasi introduttive.`;

    fetch("https://api.anthropic.com/v1/messages", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        model:"claude-sonnet-4-20250514", max_tokens:180,
        messages:[{role:"user",content:prompt}],
      }),
    })
    .then(r => r.json())
    .then(d => {
      const t = d?.content?.[0]?.text;
      if (t) setTesto(t.trim()); else setErr(true);
    })
    .catch(() => setErr(true))
    .finally(() => setLoading(false));
  }, [sel?.id, segs.length]);

  if (loading) return (
    <div style={{marginTop:14,padding:"10px 0",display:"flex",alignItems:"center",gap:8}}>
      <div style={{width:16,height:16,border:"2px solid #dee2e6",borderTopColor:"#212529",
        borderRadius:"50%",animation:"spin 1s linear infinite",flexShrink:0}}/>
      <span style={{fontSize:13,color:"#adb5bd"}}>Analisi AI in corso...</span>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
  if (err || !testo) return null;
  return (
    <div style={{marginTop:14,paddingTop:14,borderTop:"1px solid #f0f2f5"}}>
      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
        <div style={{width:18,height:18,borderRadius:5,background:"#212529",
          display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <span style={{fontSize:9,fontWeight:800,color:"#fff"}}>AI</span>
        </div>
        <span style={{fontSize:11,fontWeight:700,color:"#adb5bd",
          textTransform:"uppercase",letterSpacing:".5px"}}>Situazione attuale</span>
      </div>
      <p style={{fontSize:13,color:"#536471",lineHeight:1.55,margin:0}}>{testo}</p>
    </div>
  );
}


// ══════════════════════════════════════════════════════════
// NUOVO BENE SCREEN — Form di creazione nuovo bene pubblico
// Richiede approvazione admin prima della pubblicazione
// ══════════════════════════════════════════════════════════
const TIPI_BENE = [
  "Area verde","Pista ciclabile","Strada / Piazza","Parcheggio pubblico",
  "Scuola / Biblioteca","Ufficio pubblico","Raccolta rifiuti",
  "Monumento / Fontana","Altra opera pubblica",
];

function NuovoBeneScreen({ onClose }) {
  const [step, setStep] = useState(0); // 0=form bene, 1=conferma bene, 2=segnalazione, 3=done
  const [form, setForm] = useState({
    nome:"", tipo:"", indirizzo:"", lat:"", lng:"",
    zona:"", descrizione:"", foto:null,
  });
  const [segForm, setSegForm] = useState({ tipo:null, testo:"", foto:null });
  const [errors, setErrors] = useState({});

  function set(k,v){ setForm(f=>({...f,[k]:v})); setErrors(e=>({...e,[k]:null})); }
  function setSeg(k,v){ setSegForm(s=>({...s,[k]:v})); }

  function handleFoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => set("foto", ev.target.result);
    reader.readAsDataURL(file);
  }
  function handleSegFoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setSeg("foto", ev.target.result);
    reader.readAsDataURL(file);
  }

  function validate() {
    const e = {};
    if (!form.nome.trim())      e.nome = "Campo obbligatorio";
    if (!form.tipo)             e.tipo = "Seleziona il tipo";
    if (!form.indirizzo.trim()) e.indirizzo = "Campo obbligatorio";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    setStep(1);
  }

  const ACCENT = "#212529";
  const typeColor = form.tipo ? (TAXONOMY[form.tipo]?.color || ACCENT) : ACCENT;

  // Step 1 — bene inviato, invito a completare segnalazione
  if (step === 1) return (
    <div style={{position:"absolute",inset:0,zIndex:200,background:"#fff",
      display:"flex",flexDirection:"column",overflowY:"auto"}}>
      <div style={{flex:1,display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center",padding:"32px 24px"}}>
        <div style={{width:80,height:80,borderRadius:"50%",background:"#f0fdf4",
          display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
          <div style={{width:56,height:56,borderRadius:"50%",background:"#16a34a",
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:"0 0 0 6px #86efac40"}}>
            <Svg d={P.checkCircle} size={28} color="#fff" sw={2}/>
          </div>
        </div>
        <div style={{fontSize:20,fontWeight:800,color:"#0f1419",marginBottom:8,textAlign:"center"}}>
          Bene inviato al Team!
        </div>
        <div style={{fontSize:14,color:"#536471",textAlign:"center",lineHeight:1.6,marginBottom:20}}>
          <b style={{color:"#0f1419"}}>{form.nome}</b> e in attesa di approvazione.
          I tempi medi sono 3-5 giorni lavorativi.
        </div>
        {/* invito segnalazione */}
        <div style={{
          width:"100%",background:"#fffbeb",border:"1.5px solid #fde68a",
          borderRadius:16,padding:"16px",marginBottom:20,
        }}>
          <div style={{fontSize:14,fontWeight:700,color:"#92400e",marginBottom:6}}>
            Vuoi aggiungere una segnalazione?
          </div>
          <div style={{fontSize:13,color:"#78350f",lineHeight:1.5}}>
            Puoi gia inserire la segnalazione che ti ha spinto a censire questo bene.
            Verra pubblicata insieme al bene una volta approvato.
          </div>
        </div>
        <button onClick={() => setStep(2)}
          style={{width:"100%",background:typeColor,color:"#fff",border:"none",
            borderRadius:14,padding:"15px",fontSize:15,fontWeight:700,
            cursor:"pointer",fontFamily:"inherit",marginBottom:10,
            display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
          <Svg d={P.warning} size={18} color="#fff" sw={2}/>
          Aggiungi segnalazione
        </button>
        <button onClick={onClose}
          style={{width:"100%",background:"#f5f6f7",color:"#536471",border:"none",
            borderRadius:14,padding:"13px",fontSize:14,fontWeight:600,
            cursor:"pointer",fontFamily:"inherit"}}>
          Salta per ora
        </button>
      </div>
    </div>
  );

  // Step 2 — form segnalazione pending
  if (step === 2) return (
    <div style={{position:"absolute",inset:0,zIndex:200,background:"#f5f6f7",
      display:"flex",flexDirection:"column"}}>
      <div style={{background:"#fff",borderBottom:"1px solid #eff3f4",
        padding:"52px 16px 12px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <button onClick={() => setStep(1)} style={{background:"none",border:"none",
          cursor:"pointer",padding:4,display:"flex"}}>
          <Svg d={P.chevL} size={22} color="#212529" sw={2}/>
        </button>
        <div style={{flex:1}}>
          <div style={{fontSize:17,fontWeight:700,color:"#0f1419"}}>Nuova segnalazione</div>
          <div style={{fontSize:12,color:"#536471"}}>{form.nome}</div>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"16px 16px 32px"}}>
        {/* banner in attesa */}
        <div style={{background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:12,
          padding:"10px 14px",marginBottom:16,display:"flex",gap:10,alignItems:"flex-start"}}>
          <Svg d={P.checkCircle} size={16} color="#2563eb" sw={2}/>
          <div style={{fontSize:12,color:"#1e40af",lineHeight:1.5}}>
            Questa segnalazione sara visibile nel feed solo dopo che il bene
            <b> {form.nome}</b> verra approvato dal Team BeneComune.
          </div>
        </div>

        {/* tipo segnalazione */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:10}}>
            Tipo di segnalazione
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <button onClick={() => setSeg("tipo","neg")}
              style={{background:segForm.tipo==="neg"?"#fff5f5":"#fff",
                border:`2px solid ${segForm.tipo==="neg"?"#fca5a5":"#eff3f4"}`,
                borderRadius:14,padding:"16px 12px",cursor:"pointer",
                fontFamily:"inherit",display:"flex",alignItems:"center",gap:10,textAlign:"left"}}>
              <div style={{width:38,height:38,borderRadius:10,flexShrink:0,
                background:segForm.tipo==="neg"?"#dc2626":"#f5f6f7",
                display:"flex",alignItems:"center",justifyContent:"center",
                boxShadow:segForm.tipo==="neg"?"0 0 0 3px #fca5a540":"none"}}>
                <Svg d={P.thumbDown} size={20} color={segForm.tipo==="neg"?"#fff":"#adb5bd"} sw={2}/>
              </div>
              <div>
                <div style={{fontSize:14,fontWeight:700,
                  color:segForm.tipo==="neg"?"#dc2626":"#536471",marginBottom:2}}>
                  Problema
                </div>
                <div style={{fontSize:11,color:"#adb5bd"}}>Degrado, guasto...</div>
              </div>
            </button>
            <button onClick={() => setSeg("tipo","pos")}
              style={{background:segForm.tipo==="pos"?"#f0fdf4":"#fff",
                border:`2px solid ${segForm.tipo==="pos"?"#86efac":"#eff3f4"}`,
                borderRadius:14,padding:"16px 12px",cursor:"pointer",
                fontFamily:"inherit",display:"flex",alignItems:"center",gap:10,textAlign:"left"}}>
              <div style={{width:38,height:38,borderRadius:10,flexShrink:0,
                background:segForm.tipo==="pos"?"#16a34a":"#f5f6f7",
                display:"flex",alignItems:"center",justifyContent:"center",
                boxShadow:segForm.tipo==="pos"?"0 0 0 3px #86efac40":"none"}}>
                <Svg d={P.thumbUp} size={20} color={segForm.tipo==="pos"?"#fff":"#adb5bd"} sw={2}/>
              </div>
              <div>
                <div style={{fontSize:14,fontWeight:700,
                  color:segForm.tipo==="pos"?"#16a34a":"#536471",marginBottom:2}}>
                  Apprezzamento
                </div>
                <div style={{fontSize:11,color:"#adb5bd"}}>Stato, qualita...</div>
              </div>
            </button>
          </div>
        </div>

        {/* descrizione */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:8}}>
            Descrizione
          </div>
          <textarea value={segForm.testo} onChange={e => setSeg("testo",e.target.value)}
            placeholder="Descrivi cosa hai osservato..."
            rows={3}
            style={{width:"100%",background:"#fff",border:"1.5px solid #eff3f4",
              borderRadius:12,padding:"12px",fontSize:14,fontFamily:"inherit",
              color:"#0f1419",outline:"none",resize:"none",
              boxSizing:"border-box",lineHeight:1.4}}/>
        </div>

        {/* foto */}
        <div style={{marginBottom:20}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:8}}>
            Foto (opzionale)
          </div>
          {segForm.foto ? (
            <div style={{position:"relative",borderRadius:14,overflow:"hidden",
              border:"1.5px solid #eff3f4"}}>
              <img src={segForm.foto} alt="" style={{width:"100%",maxHeight:180,
                objectFit:"cover",display:"block"}}/>
              <button onClick={() => setSeg("foto",null)}
                style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,.6)",
                  border:"none",borderRadius:"50%",width:28,height:28,cursor:"pointer",
                  color:"#fff",fontSize:16,display:"flex",alignItems:"center",
                  justifyContent:"center"}}>x</button>
            </div>
          ) : (
            <label style={{display:"flex",alignItems:"center",justifyContent:"center",
              gap:8,height:80,border:"2px dashed #dee2e6",borderRadius:14,
              cursor:"pointer",color:"#536471",fontSize:14,fontWeight:600}}>
              <Svg d={P.upload} size={18} color="#adb5bd" sw={1.8}/>
              Aggiungi foto
              <input type="file" accept="image/*" capture="environment"
                onChange={handleSegFoto} style={{display:"none"}}/>
            </label>
          )}
        </div>

        <button onClick={() => { if (!segForm.tipo) return; setStep(3); }}
          disabled={!segForm.tipo}
          style={{width:"100%",
            background:segForm.tipo?(segForm.tipo==="neg"?"#dc2626":"#16a34a"):"#dee2e6",
            color:"#fff",border:"none",borderRadius:14,padding:"16px",
            fontSize:15,fontWeight:700,cursor:segForm.tipo?"pointer":"not-allowed",
            fontFamily:"inherit",display:"flex",alignItems:"center",
            justifyContent:"center",gap:8}}>
          <Svg d={segForm.tipo==="pos"?P.thumbUp:P.thumbDown} size={18} color="#fff" sw={2}/>
          Invia segnalazione
        </button>
        {!segForm.tipo && (
          <div style={{textAlign:"center",fontSize:11,color:"#adb5bd",marginTop:8}}>
            Seleziona il tipo di segnalazione per continuare
          </div>
        )}
      </div>
    </div>
  );

  // Step 3 — tutto inviato
  if (step === 3) return (
    <div style={{position:"absolute",inset:0,zIndex:200,background:"#fff",
      display:"flex",flexDirection:"column",alignItems:"center",
      justifyContent:"center",padding:32}}>
      <div style={{width:80,height:80,borderRadius:"50%",
        background:segForm.tipo==="pos"?"#f0fdf4":"#fff5f5",
        display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
        <div style={{width:56,height:56,borderRadius:"50%",
          background:segForm.tipo==="pos"?"#16a34a":"#dc2626",
          display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:`0 0 0 6px ${segForm.tipo==="pos"?"#86efac40":"#fca5a540"}`}}>
          <Svg d={segForm.tipo==="pos"?P.thumbUp:P.thumbDown} size={26} color="#fff" sw={2}/>
        </div>
      </div>
      <div style={{fontSize:20,fontWeight:800,color:"#0f1419",marginBottom:10,textAlign:"center"}}>
        Tutto salvato!
      </div>
      <div style={{fontSize:14,color:"#536471",textAlign:"center",lineHeight:1.6,marginBottom:20}}>
        Bene e segnalazione sono in attesa di approvazione.
        Appena il Team approva <b style={{color:"#0f1419"}}>{form.nome}</b>, tutto
        sara visibile nel feed.
      </div>
      <div style={{background:"#f5f6f7",borderRadius:14,padding:"14px 16px",
        marginBottom:24,width:"100%"}}>
        <div style={{fontSize:12,color:"#536471",lineHeight:1.6}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <Svg d={P.checkCircle} size={14} color="#16a34a" sw={2}/>
            <span>Bene <b>{form.nome}</b> — in attesa di approvazione</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <Svg d={segForm.tipo==="pos"?P.thumbUp:P.thumbDown} size={14}
              color={segForm.tipo==="pos"?"#16a34a":"#dc2626"} sw={2}/>
            <span>Segnalazione — in attesa di pubblicazione</span>
          </div>
        </div>
      </div>
      <button onClick={onClose}
        style={{width:"100%",background:ACCENT,color:"#fff",border:"none",
          borderRadius:14,padding:"15px",fontSize:15,fontWeight:700,
          cursor:"pointer",fontFamily:"inherit"}}>
        Chiudi
      </button>
    </div>
  );

  return (
    <div style={{position:"absolute",inset:0,zIndex:200,background:"#f5f6f7",
      display:"flex",flexDirection:"column"}}>

      {/* Header */}
      <div style={{background:"#fff",borderBottom:"1px solid #eff3f4",
        padding:"52px 16px 12px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <button onClick={onClose}
          style={{background:"none",border:"none",cursor:"pointer",padding:4,display:"flex"}}>
          <Svg d={P.chevL} size={22} color="#212529" sw={2}/>
        </button>
        <div style={{flex:1}}>
          <div style={{fontSize:17,fontWeight:700,color:"#0f1419"}}>Nuovo bene pubblico</div>
          <div style={{fontSize:12,color:"#536471"}}>Richiede approvazione del Team BeneComune</div>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"16px 16px 32px"}}>

        {/* Info banner */}
        <div style={{background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:12,
          padding:"10px 14px",marginBottom:16,display:"flex",gap:10,alignItems:"flex-start"}}>
          <div style={{fontSize:16,flexShrink:0}}>{"ℹ️"}</div>
          <div style={{fontSize:12,color:"#1e40af",lineHeight:1.5}}>
            La creazione di un nuovo bene richiede la verifica e approvazione da parte
            del Team di amministrazione di BeneComune prima della pubblicazione.
          </div>
        </div>

        {/* Campo: nome */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:6}}>
            Nome del bene <span style={{color:"#dc2626"}}>*</span>
          </div>
          <input value={form.nome} onChange={e => set("nome",e.target.value)}
            placeholder="Es. Parco di via Roma"
            style={{width:"100%",background:"#fff",border:`1.5px solid ${errors.nome?"#fca5a5":"#eff3f4"}`,
              borderRadius:12,padding:"12px",fontSize:14,fontFamily:"inherit",
              color:"#0f1419",outline:"none",boxSizing:"border-box"}}/>
          {errors.nome && <div style={{fontSize:11,color:"#dc2626",marginTop:4}}>{errors.nome}</div>}
        </div>

        {/* Campo: tipo */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:6}}>
            Tipo di bene <span style={{color:"#dc2626"}}>*</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {TIPI_BENE.map(t => {
              const tc = TAXONOMY[t];
              const sel = form.tipo === t;
              return (
                <button key={t} onClick={() => set("tipo",t)}
                  style={{background:sel?tc.color+"22":"#fff",
                    border:`1.5px solid ${sel?tc.color:(errors.tipo?"#fca5a5":"#eff3f4")}`,
                    borderRadius:12,padding:"10px 8px",cursor:"pointer",
                    fontFamily:"inherit",display:"flex",alignItems:"center",gap:8,
                    textAlign:"left"}}>
                  <div style={{width:28,height:28,borderRadius:8,background:sel?tc.color:tc.color+"33",
                    flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Svg d={P[ICO_FOR_TYPE[t]||"tool"]} size={14} color={sel?"#fff":tc.color} sw={1.8}/>
                  </div>
                  <span style={{fontSize:11,fontWeight:sel?700:500,
                    color:sel?tc.color:"#536471",lineHeight:1.2}}>{t}</span>
                </button>
              );
            })}
          </div>
          {errors.tipo && <div style={{fontSize:11,color:"#dc2626",marginTop:4}}>{errors.tipo}</div>}
        </div>

        {/* Campo: indirizzo */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:6}}>
            Indirizzo <span style={{color:"#dc2626"}}>*</span>
          </div>
          <input value={form.indirizzo} onChange={e => set("indirizzo",e.target.value)}
            placeholder="Es. Via Roma 12, Latina"
            style={{width:"100%",background:"#fff",border:`1.5px solid ${errors.indirizzo?"#fca5a5":"#eff3f4"}`,
              borderRadius:12,padding:"12px",fontSize:14,fontFamily:"inherit",
              color:"#0f1419",outline:"none",boxSizing:"border-box"}}/>
          {errors.indirizzo && <div style={{fontSize:11,color:"#dc2626",marginTop:4}}>{errors.indirizzo}</div>}
        </div>

        {/* Campo: posizione sulla mappa (geolocalizzazione - coming soon) */}
        <div style={{marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
            <div style={{fontSize:13,fontWeight:700,color:"#0f1419"}}>
              Posizione sulla mappa
            </div>
            <span style={{fontSize:11,fontWeight:600,color:"#2563eb",
              background:"#eff6ff",borderRadius:20,padding:"2px 8px"}}>
              Prossimamente
            </span>
          </div>
          <div style={{
            background:"#f5f6f7",border:"1.5px dashed #dee2e6",borderRadius:14,
            height:110,display:"flex",flexDirection:"column",
            alignItems:"center",justifyContent:"center",gap:8,cursor:"not-allowed",
          }}>
            <div style={{width:40,height:40,borderRadius:12,background:"#e2e8f0",
              display:"flex",alignItems:"center",justifyContent:"center"}}>
              <Svg d={P.map} size={22} color="#94a3b8" sw={1.8}/>
            </div>
            <div style={{fontSize:12,color:"#94a3b8",fontWeight:600,textAlign:"center",lineHeight:1.4}}>
              Indica il bene sulla mappa con geolocalizzazione
            </div>
          </div>
          <div style={{fontSize:11,color:"#94a3b8",marginTop:5}}>
            La posizione determinera automaticamente la zona di appartenenza.
          </div>
        </div>

        {/* Campo: zona (selezione manuale come fallback) */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:6}}>
            Zona del Comune
          </div>
          <div style={{position:"relative"}}>
            <select value={form.zona} onChange={e => set("zona",e.target.value)}
              style={{width:"100%",appearance:"none",background:"#fff",
                border:"1.5px solid #eff3f4",borderRadius:12,
                padding:"12px 36px 12px 12px",fontSize:14,fontFamily:"inherit",
                color:form.zona?"#0f1419":"#adb5bd",cursor:"pointer",outline:"none",
                boxSizing:"border-box"}}>
              <option value="">Seleziona zona (opzionale)</option>
              {ZONE_LIST.map(z => (
                <option key={z.id} value={z.id}>{z.label}</option>
              ))}
            </select>
            <div style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}>
              <Svg d={P.chevDown} size={14} color="#6c757d" sw={2}/>
            </div>
          </div>
          <div style={{fontSize:11,color:"#94a3b8",marginTop:4}}>
            Verra determinata automaticamente dalla posizione quando disponibile.
          </div>
        </div>

        {/* Campo: descrizione */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:6}}>
            Descrizione (opzionale)
          </div>
          <textarea value={form.descrizione} onChange={e => set("descrizione",e.target.value)}
            placeholder="Descrivi brevemente il bene e perche dovrebbe essere monitorato..."
            rows={3}
            style={{width:"100%",background:"#fff",border:"1.5px solid #eff3f4",
              borderRadius:12,padding:"12px",fontSize:14,fontFamily:"inherit",
              color:"#0f1419",outline:"none",resize:"none",
              boxSizing:"border-box",lineHeight:1.4}}/>
        </div>

        {/* Campo: foto */}
        <div style={{marginBottom:20}}>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:6}}>
            Foto del bene (opzionale)
          </div>
          {form.foto ? (
            <div style={{position:"relative",borderRadius:14,overflow:"hidden",
              border:"1.5px solid #eff3f4"}}>
              <img src={form.foto} alt="" style={{width:"100%",maxHeight:180,
                objectFit:"cover",display:"block"}}/>
              <button onClick={() => set("foto",null)}
                style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,.6)",
                  border:"none",borderRadius:"50%",width:28,height:28,cursor:"pointer",
                  color:"#fff",fontSize:16,display:"flex",alignItems:"center",
                  justifyContent:"center"}}>x</button>
            </div>
          ) : (
            <label style={{display:"flex",alignItems:"center",justifyContent:"center",
              gap:8,height:80,border:"2px dashed #dee2e6",borderRadius:14,
              cursor:"pointer",color:"#536471",fontSize:14,fontWeight:600}}>
              <Svg d={P.upload} size={18} color="#adb5bd" sw={1.8}/>
              Aggiungi foto
              <input type="file" accept="image/*" capture="environment"
                onChange={handleFoto} style={{display:"none"}}/>
            </label>
          )}
        </div>

        {/* Nota approvazione */}
        <div style={{background:"#f5f6f7",borderRadius:12,padding:"12px 14px",marginBottom:20}}>
          <div style={{fontSize:12,color:"#536471",lineHeight:1.5}}>
            <b style={{color:"#0f1419"}}>Nota:</b> I dati inseriti saranno visibili
            al Team di amministrazione di BeneComune per la verifica. Il bene sara
            pubblicato solo dopo la loro approvazione.
          </div>
        </div>

        <button onClick={handleSubmit}
          style={{width:"100%",background:ACCENT,color:"#fff",border:"none",
            borderRadius:14,padding:"16px",fontSize:16,fontWeight:700,
            cursor:"pointer",fontFamily:"inherit",display:"flex",
            alignItems:"center",justifyContent:"center",gap:8}}>
          <Svg d={P.check} size={18} color="#fff" sw={2.5}/>
          Invia al Team BeneComune
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// LAVORI SCREEN — Landing page dettaglio intervento
// ══════════════════════════════════════════════════════════
function LavoriScreen({ maint, bene, onClose, onStakeholder }) {
  const isRitardo  = maint.scaduta;
  const isPrevisto = !maint.scaduta && maint.dataInizio >= "2026";
  const stato      = isRitardo ? "Lavori in Ritardo" : isPrevisto ? "Lavori Previsti" : "Lavori in Corso";
  const accentCol  = isRitardo ? "#dc2626" : isPrevisto ? "#2563eb" : "#d97706";
  const bgCol      = isRitardo ? "#fef2f2" : isPrevisto ? "#eff6ff" : "#fffbeb";
  const borderCol  = isRitardo ? "#fca5a5" : isPrevisto ? "#bfdbfe" : "#fde68a";

  const TIPO_COLOR = { stato:"#2563eb", ritardo:"#dc2626", costo:"#d97706", commento:"#536471" };
  const TIPO_LABEL = { stato:"Aggiornamento", ritardo:"Ritardo", costo:"Variazione costi", commento:"Commento" };

  // Compute progress percentage
  const parseDate = (s) => {
    const p = s.match(/(\d{2})\/(\d{2})\/(\d{4})/);
    return p ? new Date(+p[3], +p[2]-1, +p[1]) : null;
  };
  const dStart = parseDate(maint.dataInizio) || new Date("2023-12-18");
  const dEnd   = parseDate(maint.dataFine)   || new Date("2026-06-30");
  const dNow   = new Date("2026-03-24");
  const pct    = Math.max(0, Math.min(100, Math.round(
    (dNow - dStart) / (dEnd - dStart) * 100
  )));

  // Cost delta bar scale
  const ciNum = maint.ci ? parseInt(maint.ci.replace(/\D/g,"")) : 0;
  const cpNum = maint.cp ? parseInt(maint.cp.replace(/\D/g,"")) : 0;
  const maxC  = Math.max(ciNum, cpNum, 1);

  return (
    <div style={{position:"absolute",inset:0,zIndex:50,background:"#f5f6f7",
      display:"flex",flexDirection:"column",overflowY:"auto"}}>

      {/* Header */}
      <div style={{position:"sticky",top:0,zIndex:10,background:"#fff",
        borderBottom:"1px solid #eff3f4",padding:"8px 16px 10px",
        display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <button onClick={onClose} style={{background:"none",border:"none",
          cursor:"pointer",padding:4,display:"flex"}}>
          <Svg d={P.chevL} size={22} color="#212529" sw={2}/>
        </button>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:15,fontWeight:700,color:"#0f1419",
            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
            {stato}
          </div>
          <div style={{fontSize:11,color:"#536471",marginTop:1}}>{bene?.name}</div>
        </div>
        <span style={{fontSize:11,fontWeight:700,color:accentCol,
          background:bgCol,border:`1px solid ${borderCol}`,
          borderRadius:20,padding:"3px 10px",whiteSpace:"nowrap",flexShrink:0}}>
          {isRitardo ? "In ritardo" : isPrevisto ? "Previsto" : "In corso"}
        </span>
      </div>

      {/* Hero banner */}
      <div style={{
        margin:"12px 16px 0",borderRadius:16,padding:"18px 20px",
        background:bgCol,border:`1.5px solid ${borderCol}`,
        display:"flex",gap:14,alignItems:"center",
        boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
        <div style={{width:52,height:52,borderRadius:14,flexShrink:0,
          background:accentCol,display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:`0 0 0 4px ${accentCol}22`}}>
          <Svg d={P.hardhat} size={28} color="#fff" sw={1.8}/>
        </div>
        <div style={{flex:1}}>
          <div style={{fontSize:16,fontWeight:800,color:accentCol,marginBottom:3}}>
            {maint.titolo}
          </div>
          <div style={{fontSize:12,color:"#536471"}}>{bene?.indirizzo}</div>
        </div>
      </div>

      {/* Progress bar temporale */}
      <div style={{margin:"10px 16px 0",background:"#fff",borderRadius:16,
        padding:"16px 20px",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
        <div style={{fontSize:12,fontWeight:700,color:"#0f1419",marginBottom:12}}>
          Avanzamento temporale
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <span style={{fontSize:11,color:"#536471"}}>{maint.dataInizio}</span>
          <span style={{fontSize:12,fontWeight:700,color:accentCol}}>{pct}{"% trascorso"}</span>
          <span style={{fontSize:11,color:isRitardo?"#dc2626":"#536471",fontWeight:isRitardo?700:400}}>
            {maint.dataFine}{isRitardo?" ⚠":""}
          </span>
        </div>
        <div style={{height:10,background:"#f0f2f5",borderRadius:6,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,
            background:isRitardo?"linear-gradient(to right,#f59e0b,#dc2626)":accentCol,
            borderRadius:6,transition:"width .5s"}}/>
        </div>
        {isRitardo && maint.ripian && maint.ripian.length > 0 && (
          <div style={{marginTop:12,padding:"10px 12px",background:"#fff5f5",
            borderRadius:10,border:"1px solid #fca5a5"}}>
            <div style={{fontSize:11,fontWeight:700,color:"#dc2626",marginBottom:6,
              textTransform:"uppercase",letterSpacing:".4px"}}>
              Storico ripianificazioni
            </div>
            {maint.ripian.map((r,i) => (
              <div key={i} style={{display:"flex",gap:8,marginBottom:i<maint.ripian.length-1?6:0}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:"#dc2626",
                  marginTop:5,flexShrink:0}}/>
                <span style={{fontSize:12,color:"#536471"}}>{r}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dati economici */}
      {maint.ci && (
        <div style={{margin:"10px 16px 0",background:"#fff",borderRadius:16,
          padding:"16px 20px",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
          <div style={{fontSize:12,fontWeight:700,color:"#0f1419",marginBottom:12}}>
            Dati economici dell{"'"}intervento
          </div>
          <div style={{display:"flex",gap:16,marginBottom:14}}>
            <div style={{flex:1}}>
              <div style={{fontSize:10,color:"#adb5bd",marginBottom:3}}>Importo iniziale</div>
              <div style={{fontSize:14,fontWeight:700,color:"#0f1419"}}>{maint.ci}</div>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:10,color:"#adb5bd",marginBottom:3}}>Importo aggiornato</div>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <div style={{fontSize:14,fontWeight:700,
                  color:maint.delta>0?"#dc2626":"#0f1419"}}>{maint.cp}</div>
                {maint.delta > 0 && (
                  <span style={{fontSize:11,fontWeight:700,color:"#fff",
                    background:"#dc2626",borderRadius:20,padding:"1px 7px"}}>
                    {"+"+maint.delta+"%"}
                  </span>
                )}
              </div>
            </div>
          </div>
          {/* Mini bar chart */}
          <div style={{display:"flex",gap:12,alignItems:"flex-end",height:60}}>
            <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <div style={{width:"100%",
                height:Math.round(ciNum/maxC*44)+"px",
                background:"#0f1419",borderRadius:"4px 4px 0 0",
                display:"flex",alignItems:"flex-end",justifyContent:"center",paddingBottom:3}}>
                <span style={{fontSize:8,color:"#fff",fontWeight:700}}>prev.</span>
              </div>
              <span style={{fontSize:10,color:"#536471"}}>Preventivo</span>
            </div>
            <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <div style={{width:"100%",
                height:Math.round(cpNum/maxC*44)+"px",
                background:maint.delta>0?"#dc2626":"#16a34a",
                borderRadius:"4px 4px 0 0",
                display:"flex",alignItems:"flex-end",justifyContent:"center",paddingBottom:3}}>
                <span style={{fontSize:8,color:"#fff",fontWeight:700}}>att.</span>
              </div>
              <span style={{fontSize:10,color:"#536471"}}>Attuale</span>
            </div>
          </div>
        </div>
      )}

      {/* Responsabili comunali + Aziende coinvolte */}
      <div style={{margin:"10px 16px 0",background:"#fff",borderRadius:16,
        overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
        <div style={{fontSize:12,fontWeight:700,color:"#0f1419",
          padding:"14px 16px 10px"}}>Soggetti coinvolti</div>

        {/* Responsabile Comunale */}
        {bene?.rispId && STAKEHOLDERS_FULL[bene.rispId] && (() => {
          const s = STAKEHOLDERS_FULL[bene.rispId];
          return (
            <button onClick={() => onStakeholder(s)}
              style={{width:"100%",background:"none",border:"none",
                borderTop:"1px solid #f5f6f7",
                padding:"12px 16px",display:"flex",alignItems:"center",gap:12,
                cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
              <div style={{width:40,height:40,borderRadius:11,background:"#2563eb",
                flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Svg d={P.building} size={18} color="#fff" sw={1.8}/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                  <span style={{fontSize:10,fontWeight:700,color:"#fff",
                    background:"#2563eb",borderRadius:20,padding:"1px 7px"}}>
                    RUP
                  </span>
                  <span style={{fontSize:10,color:"#adb5bd"}}>Responsabile Unico</span>
                </div>
                <div style={{fontSize:13,fontWeight:700,color:"#0f1419",
                  whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                  {s.nome}
                </div>
                <div style={{fontSize:11,color:"#536471",marginTop:1}}>{s.ruolo}</div>
                {s.email && (
                  <div style={{fontSize:11,color:"#2563eb",marginTop:2}}>{s.email}</div>
                )}
              </div>
              <Svg d={P.chevR} size={14} color="#adb5bd" sw={2}/>
            </button>
          );
        })()}

        {/* Azienda coinvolta */}
        {bene?.dittaId && STAKEHOLDERS_FULL[bene.dittaId] && (() => {
          const s = STAKEHOLDERS_FULL[bene.dittaId];
          return (
            <button onClick={() => onStakeholder(s)}
              style={{width:"100%",background:"none",border:"none",
                borderTop:"1px solid #f5f6f7",
                padding:"12px 16px",display:"flex",alignItems:"center",gap:12,
                cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
              <div style={{width:40,height:40,borderRadius:11,background:"#d97706",
                flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Svg d={P.tool} size={18} color="#fff" sw={1.8}/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                  <span style={{fontSize:10,fontWeight:700,color:"#fff",
                    background:"#d97706",borderRadius:20,padding:"1px 7px"}}>
                    Azienda
                  </span>
                  <span style={{fontSize:10,color:"#adb5bd"}}>{s.ente}</span>
                </div>
                <div style={{fontSize:13,fontWeight:700,color:"#0f1419",
                  whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                  {s.nome}
                </div>
                <div style={{fontSize:11,color:"#536471",marginTop:1}}>{s.ruolo}</div>
                {s.email && (
                  <div style={{fontSize:11,color:"#d97706",marginTop:2}}>{s.email}</div>
                )}
              </div>
              <Svg d={P.chevR} size={14} color="#adb5bd" sw={2}/>
            </button>
          );
        })()}
      </div>

      {/* Timeline eventi */}
      {maint.eventi && maint.eventi.length > 0 && (
        <div style={{margin:"10px 16px 0",background:"#fff",borderRadius:16,
          padding:"16px 20px",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
          <div style={{fontSize:12,fontWeight:700,color:"#0f1419",marginBottom:14}}>
            Timeline intervento
          </div>
          {maint.eventi.map((ev,i) => (
            <div key={i} style={{display:"flex",gap:12,
              marginBottom:i<maint.eventi.length-1?14:0,alignItems:"flex-start"}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
                <div style={{width:10,height:10,borderRadius:"50%",
                  background:TIPO_COLOR[ev.tipo]||"#adb5bd",marginTop:3,flexShrink:0}}/>
                {i<maint.eventi.length-1 && (
                  <div style={{width:2,height:24,background:"#eff3f4",marginTop:2}}/>
                )}
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",
                  alignItems:"center",marginBottom:2}}>
                  <span style={{fontSize:10,fontWeight:700,
                    color:TIPO_COLOR[ev.tipo]||"#adb5bd",
                    textTransform:"uppercase",letterSpacing:".4px"}}>
                    {TIPO_LABEL[ev.tipo]||ev.tipo}
                  </span>
                  <span style={{fontSize:10,color:"#adb5bd"}}>{ev.data}</span>
                </div>
                <div style={{fontSize:12,color:"#0f1419",lineHeight:1.45}}>{ev.testo}</div>
                {ev.utente && (
                  <div style={{fontSize:10,color:"#536471",marginTop:2}}>
                    {ev.utente}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fonte dati */}
      <div style={{margin:"10px 16px 0",padding:"12px 16px",
        background:"#f5f6f7",borderRadius:12}}>
        <div style={{fontSize:11,color:"#adb5bd",lineHeight:1.5}}>
          Dati da atti pubblici verificabili su{" "}
          <span style={{color:"#2563eb"}}>trasparenza.comune.latina.it</span>
          {" · "}Aggiornato al 24/03/2026
        </div>
      </div>

      <div style={{height:32}}/>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// PROFILE SCREEN — Stakeholder / Custodian detail page
// ══════════════════════════════════════════════════════════
function ProfileScreen({ profile, onClose }) {
  const isComunale  = profile.tipo === "comunale";
  const isDitta     = profile.tipo === "azienda";
  const isCustodian = profile.tipo === "custodian";
  const accentColor = isComunale?"#2563eb":isDitta?"#d97706":"#f59e0b";
  const bgColor     = isComunale?"#eff6ff":isDitta?"#fffbeb":"#fef3c7";
  return (
    <div style={{position:"absolute",inset:0,zIndex:50,background:"#f5f6f7",
      display:"flex",flexDirection:"column",overflowY:"auto"}}>
      <div style={{position:"sticky",top:0,zIndex:10,background:"#fff",
        borderBottom:"1px solid #eff3f4",padding:"8px 16px 10px",
        display:"flex",alignItems:"center",gap:10}}>
        <button onClick={onClose} style={{background:"none",border:"none",
          cursor:"pointer",padding:4,display:"flex"}}>
          <Svg d={P.chevL} size={22} color="#212529" sw={2}/>
        </button>
        <span style={{fontSize:15,fontWeight:700,color:"#0f1419",flex:1}}>
          {isComunale?"Responsabile comunale":isDitta?"Ditta appaltatrice":"Cittadino Custodian"}
        </span>
        <span style={{fontSize:11,fontWeight:700,color:accentColor,
          background:bgColor,borderRadius:20,padding:"4px 10px"}}>
          {isComunale?"Comune":isDitta?"Impresa":"Custodian"}
        </span>
      </div>
      <div style={{margin:"12px 16px 0",background:"#fff",borderRadius:16,
        overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
        <div style={{background:accentColor,padding:"20px",
          display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:60,height:60,borderRadius:16,background:"rgba(255,255,255,.2)",
            flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
            {isCustodian
              ? <span style={{fontSize:28}}>{profile.medal||"🏆"}</span>
              : <Svg d={isComunale?P.building:P.tool} size={28} color="#fff" sw={1.8}/>}
          </div>
          <div>
            <div style={{fontSize:18,fontWeight:800,color:"#fff",lineHeight:1.2,marginBottom:4}}>
              {profile.nome}
            </div>
            <div style={{fontSize:13,color:"rgba(255,255,255,.8)"}}>{profile.ruolo}</div>
            {profile.ente && (
              <div style={{fontSize:12,color:"rgba(255,255,255,.65)",marginTop:2}}>{profile.ente}</div>
            )}
          </div>
        </div>
        {!isCustodian && (profile.email||profile.tel) && (
          <div style={{padding:"14px 20px",borderTop:"1px solid #f5f6f7"}}>
            {profile.email && (
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:profile.tel?8:0}}>
                <div style={{width:28,height:28,borderRadius:8,background:bgColor,
                  flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Svg d={P.bubble} size={14} color={accentColor} sw={1.8}/>
                </div>
                <span style={{fontSize:13,color:"#0f1419"}}>{profile.email}</span>
              </div>
            )}
            {profile.tel && (
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:28,height:28,borderRadius:8,background:bgColor,
                  flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Svg d={P.user} size={14} color={accentColor} sw={1.8}/>
                </div>
                <span style={{fontSize:13,color:"#0f1419"}}>{profile.tel}</span>
              </div>
            )}
          </div>
        )}
        {isCustodian && (
          <div style={{padding:"14px 20px",borderTop:"1px solid #f5f6f7",
            display:"flex",gap:20,alignItems:"flex-start"}}>
            <div style={{textAlign:"center",flexShrink:0}}>
              <div style={{fontSize:28,fontWeight:900,color:accentColor}}>{profile.punti}</div>
              <div style={{fontSize:11,color:"#536471"}}>punti totali</div>
            </div>
            <div style={{fontSize:13,color:"#536471",lineHeight:1.5}}>
              Custodian di {(profile.attiBeni||[]).length} beni.
              Guadagna punti extra confermando le risoluzioni.
            </div>
          </div>
        )}
      </div>
      {/* Beni monitorati (custodian) */}
      {isCustodian && profile.attiBeni && profile.attiBeni.length > 0 && (
        <div style={{margin:"10px 16px 0"}}>
          <div style={{fontSize:11,fontWeight:700,color:"#adb5bd",
            textTransform:"uppercase",letterSpacing:".6px",marginBottom:8,paddingLeft:4}}>
            Beni monitorati
          </div>
          <div style={{background:"#fff",borderRadius:16,overflow:"hidden",
            boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
            {profile.attiBeni.map((b,i) => {
              const bObj = BENI.find(x=>x.id===b.id);
              const bColor = TAXONOMY[bObj?.type]?.color||"#6c757d";
              return (
                <div key={b.id} style={{padding:"12px 14px",
                  borderBottom:i<profile.attiBeni.length-1?"1px solid #f5f6f7":"none",
                  display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:10,height:10,borderRadius:"50%",
                    background:["#f59e0b","#9ca3af","#b45309"][b.rank]||"#6c757d",
                    flexShrink:0}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13,fontWeight:700,color:"#0f1419",
                      whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                      {b.nome}
                    </div>
                    <div style={{fontSize:12,color:"#536471"}}>{b.pts} punti accumulati</div>
                  </div>
                  <span style={{fontSize:11,fontWeight:700,color:accentColor}}>
                    {["🥇","🥈","🥉"][b.rank]||"·"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!isCustodian && profile.atti && profile.atti.length > 0 && (
        <div style={{margin:"10px 16px 0"}}>
          <div style={{fontSize:11,fontWeight:700,color:"#adb5bd",
            textTransform:"uppercase",letterSpacing:".6px",marginBottom:8,paddingLeft:4}}>
            Interventi e atti pubblici
          </div>
          <div style={{background:"#fff",borderRadius:16,overflow:"hidden",
            boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
            {profile.atti.map((a,i) => (
              <div key={i} style={{padding:"14px 16px",
                borderBottom:i<profile.atti.length-1?"1px solid #f5f6f7":"none"}}>
                <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
                  <div style={{width:8,height:8,borderRadius:"50%",marginTop:5,flexShrink:0,
                    background:a.stato==="In corso"?accentColor:"#16a34a"}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:2}}>{a.bene}</div>
                    <div style={{fontSize:12,color:"#536471",marginBottom:4}}>{a.atto}</div>
                    <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                      <span style={{fontSize:11,fontWeight:700,
                        color:a.stato==="In corso"?accentColor:"#16a34a",
                        background:a.stato==="In corso"?bgColor:"#f0fdf4",
                        borderRadius:20,padding:"2px 8px"}}>{a.stato}</span>
                      {a.importo && <span style={{fontSize:11,color:"#536471",fontWeight:600}}>{a.importo}</span>}
                      <span style={{fontSize:11,color:"#adb5bd"}}>{a.anno}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {profile.bioUrl && (
            <div style={{marginTop:8,padding:"0 2px"}}>
              <div style={{fontSize:11,color:"#adb5bd",lineHeight:1.4}}>
                Fonte verificabile: {profile.bioUrl}
              </div>
            </div>
          )}
        </div>
      )}
      <div style={{height:32}}/>
    </div>
  );
}

// ── Categorie problemi per tipo di bene ──
const PROBLEMI = {
  "Area verde":          [["Attrezzi rotti","attrezzi"],["Rifiuti abbandonati","rifiuti"],["Atti vandalici","vandali"],["Illuminazione guasta","illuminazione"],["Erba alta / incuria","verde"],["Altro","altro"]],
  "Pista ciclabile":     [["Fondo sconnesso / buca","buca"],["Segnaletica illeggibile","segnaletica"],["Ostacolo sul percorso","ostacolo"],["Rifiuti abbandonati","rifiuti"],["Illuminazione guasta","illuminazione"],["Altro","altro"]],
  "Strada / Piazza":     [["Buca nel manto","buca"],["Marciapiede danneggiato","marciapiede"],["Rifiuti abbandonati","rifiuti"],["Illuminazione guasta","illuminazione"],["Atti vandalici","vandali"],["Altro","altro"]],
  "Parcheggio pubblico": [["Illuminazione guasta","illuminazione"],["Fondo danneggiato","fondo"],["Segnaletica illeggibile","segnaletica"],["Rifiuti abbandonati","rifiuti"],["Altro","altro"]],
  "Scuola / Biblioteca": [["Danni strutturali","struttura"],["Pulizia carente","pulizia"],["Barriere accessibilita","accessibilita"],["Attrezzature guaste","attrezzi"],["Altro","altro"]],
  "Ufficio pubblico":    [["Barriere accessibilita","accessibilita"],["Pulizia carente","pulizia"],["Segnaletica mancante","segnaletica"],["Attrezzature guaste","attrezzi"],["Altro","altro"]],
  "_default":            [["Danni visibili","danno"],["Rifiuti abbandonati","rifiuti"],["Atti vandalici","vandali"],["Illuminazione guasta","illuminazione"],["Sicurezza compromessa","sicurezza"],["Altro","altro"]],
};

function NuovaSegnalazioneWizard({ onClose, onSubmit, segnalazioni, benePresel, avatars }) {
  const [step, setStep] = useState(benePresel ? 1 : 0);
  const [bene, setBene] = useState(benePresel || null);
  const [tipo, setTipo] = useState(null); // "neg" | "pos"
  const [problema, setProblema] = useState(null);
  const [testo, setTesto] = useState("");
  const [foto, setFoto] = useState(null);
  const [segEsistenti, setSegEsistenti] = useState([]);
  const [beneSearch, setBeneSearch] = useState("");
  const [showNuovoBene, setShowNuovoBene] = useState(false);

  const problemiList = bene ? (PROBLEMI[bene.type] || PROBLEMI["_default"]) : [];
  const tax = bene ? TAXONOMY[bene.type] : null;
  const beneColor = tipo === "pos" ? "#16a34a" : tipo === "neg" ? "#dc2626" : (tax?.color || "#f59e0b");
  const beneAvatar = bene ? (avatars[bene.id] || null) : null;

  function handleFoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setFoto(ev.target.result);
    reader.readAsDataURL(file);
  }

  function handleTipo(t) {
    setTipo(t);
    setStep(t === "pos" ? 3 : 1); // pos -> skip categoria, go to dettagli; neg -> scegli categoria
  }

  function handleProblema(p) {
    setProblema(p);
    // For neg: show existing segnalazioni neg on same bene
    const segsOnBene = (segnalazioni[bene.id] || []).filter(s => s.tipo === "neg" && !s.risolto);
    const sorted = [...segsOnBene].sort((a, b) => {
      const aM = a.label === p[0] || a.categoria === p[1];
      const bM = b.label === p[0] || b.categoria === p[1];
      return (bM ? 1 : 0) - (aM ? 1 : 0);
    });
    setSegEsistenti(sorted);
    setStep(2);
  }

  function handleSubmit() {
    if (!bene) return;
    const label = tipo === "pos"
      ? (testo.trim() || "Apprezzamento")
      : (problema ? problema[0] : "Problema");
    onSubmit({
      beneId: bene.id,
      tipo,
      label,
      categoria: problema ? problema[1] : "apprezzamento",
      testo: testo.trim() || label,
      foto,
    });
    setStep(4);
    setTimeout(onClose, 1800);
  }

  return (
    <div style={{position:"absolute",inset:0,zIndex:100,background:"#fff",display:"flex",flexDirection:"column"}}>

      {/* Header */}
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"52px 16px 12px",
        borderBottom:"1px solid #eff3f4",background:"#fff"}}>
        <button onClick={step > 0 && step < 4 ? () => setStep(s => s===2?1:s===3&&tipo==="pos"?0:Math.max(0,s-1)) : onClose}
          style={{background:"none",border:"none",cursor:"pointer",padding:4,display:"flex"}}>
          <Svg d={step>0&&step<4?P.chevL:P.plus} size={22}
            color={step>0&&step<4?"#212529":"#fff"} sw={2}/>
        </button>
        <span style={{fontSize:17,fontWeight:700,color:"#0f1419",flex:1}}>
          {step===0&&"Dove?"}
          {step===1&&(tipo==="neg"?"Che problema?":"Tipo segnalazione")}
          {step===2&&"Gia segnalato?"}
          {step===3&&"Dettagli"}
          {step===4&&(tipo==="pos"?"Grazie!":"Inviato!")}
        </span>
        {step < 4 && (
          <button onClick={onClose}
            style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"#536471",lineHeight:1,padding:"0 4px"}}>
            x
          </button>
        )}
      </div>

      {/* Progress bar */}
      {step < 4 && (
        <div style={{height:3,background:"#f0f2f5"}}>
          <div style={{height:"100%",background:beneColor,transition:"width .3s",
            width:["20%","45%","65%","90%","100%"][step]}}/>
        </div>
      )}

      {/* STEP 0: Scegli bene */}
      {step === 0 && (
        <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px"}}>
          {/* Search bar */}
          <div style={{background:"#f0f2f5",borderRadius:24,padding:"9px 14px",
            display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <Svg d={P.search} size={15} color="#adb5bd"/>
            <input value={beneSearch} onChange={e => setBeneSearch(e.target.value)}
              placeholder="Cerca bene pubblico..."
              style={{flex:1,background:"none",border:"none",outline:"none",
                fontSize:14,fontFamily:"inherit",color:"#212529"}}/>
            {beneSearch && (
              <button onClick={() => setBeneSearch("")}
                style={{background:"none",border:"none",cursor:"pointer",
                  color:"#adb5bd",fontSize:16,padding:0}}>x</button>
            )}
          </div>
          {/* Beni filtrati */}
          {BENI.filter(b =>
            !beneSearch.trim() ||
            b.name.toLowerCase().includes(beneSearch.toLowerCase()) ||
            b.indirizzo.toLowerCase().includes(beneSearch.toLowerCase()) ||
            b.type.toLowerCase().includes(beneSearch.toLowerCase())
          ).map(b => {
            const t = TAXONOMY[b.type];
            const av = avatars[b.id] || null;
            return (
              <button key={b.id} onClick={() => { setBene(b); setStep(1); }}
                style={{width:"100%",background:"#fff",border:"1px solid #eff3f4",
                  borderRadius:14,padding:"10px 14px",marginBottom:8,display:"flex",
                  alignItems:"center",gap:12,cursor:"pointer",fontFamily:"inherit",textAlign:"left",
                  boxShadow:"0 1px 3px rgba(0,0,0,.05)"}}>
                <div style={{width:44,height:44,borderRadius:"50%",background:t.color,
                  flexShrink:0,overflow:"hidden",display:"flex",alignItems:"center",
                  justifyContent:"center",border:`2px solid ${t.color}44`}}>
                  {av
                    ? <img src={av} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                    : <Svg d={P[ICO_FOR_TYPE[b.type]||"tool"]} size={22} color="#fff" sw={1.8}/>
                  }
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:14,fontWeight:700,color:"#0f1419",
                    whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{b.name}</div>
                  <div style={{fontSize:12,color:"#536471"}}>{b.type} {"·"} {b.dist}</div>
                </div>
                <Svg d={P.chevR} size={16} color="#dee2e6" sw={2}/>
              </button>
            );
          })}
          {/* Bene non trovato → Crea nuovo */}
          <div style={{marginTop:4,borderTop:"1px solid #eff3f4",paddingTop:14}}>
            <div style={{fontSize:12,color:"#536471",marginBottom:10,textAlign:"center"}}>
              Non trovi il bene? Segnalalo tu per primo.
            </div>
            <button onClick={() => setShowNuovoBene(true)}
              style={{width:"100%",background:"#f5f6f7",border:"2px dashed #dee2e6",
                borderRadius:14,padding:"14px",cursor:"pointer",fontFamily:"inherit",
                display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:44,height:44,borderRadius:"50%",background:"#212529",
                flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Svg d={P.plus} size={22} color="#fff" sw={2.5}/>
              </div>
              <div style={{textAlign:"left"}}>
                <div style={{fontSize:14,fontWeight:700,color:"#0f1419",marginBottom:2}}>
                  Aggiungi nuovo bene pubblico
                </div>
                <div style={{fontSize:12,color:"#536471"}}>
                  Richiede approvazione del Team BeneComune
                </div>
              </div>
            </button>
          </div>
          {/* NuovoBeneScreen overlay */}
          {showNuovoBene && (
            <NuovoBeneScreen onClose={() => setShowNuovoBene(false)}/>
          )}
        </div>
      )}

      {/* STEP 0.5 (still rendered as part of step 0 flow) -> after bene click show tipo */}
      {/* Actually tipo is chosen in step 1 when tipo===null */}
      {step === 1 && bene && tipo === null && (
        <div style={{flex:1,overflowY:"auto",padding:"20px 16px 24px"}}>
          {/* bene chip */}
          <div style={{display:"flex",alignItems:"center",gap:10,background:"#f5f6f7",
            borderRadius:12,padding:"10px 12px",marginBottom:24}}>
            <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,
              background:TAXONOMY[bene.type]?.color||"#6c757d",overflow:"hidden",
              display:"flex",alignItems:"center",justifyContent:"center"}}>
              {beneAvatar
                ? <img src={beneAvatar} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                : <Svg d={P[ICO_FOR_TYPE[bene.type]||"tool"]} size={16} color="#fff" sw={1.8}/>}
            </div>
            <span style={{fontSize:14,fontWeight:600,color:"#0f1419",flex:1}}>{bene.name}</span>
            <button onClick={() => setStep(0)}
              style={{background:"none",border:"none",cursor:"pointer",fontSize:12,
                color:"#536471",fontFamily:"inherit",fontWeight:600}}>Cambia</button>
          </div>

          <div style={{fontSize:16,fontWeight:700,color:"#0f1419",marginBottom:6,textAlign:"center"}}>
            Cosa vuoi condividere?
          </div>
          <div style={{fontSize:13,color:"#536471",textAlign:"center",marginBottom:28}}>
            Hai notato qualcosa di positivo o un problema?
          </div>

          {/* Bottone PROBLEMA */}
          <button onClick={() => handleTipo("neg")}
            style={{width:"100%",background:"#fff5f5",border:"2px solid #fca5a5",
              borderRadius:18,padding:"20px 16px",marginBottom:14,cursor:"pointer",
              fontFamily:"inherit",textAlign:"left",display:"flex",alignItems:"center",gap:16}}>
            <div style={{
              width:52,height:52,borderRadius:"50%",flexShrink:0,
              background:"#dc2626",display:"flex",alignItems:"center",justifyContent:"center",
              boxShadow:"0 0 0 4px #fca5a540",
            }}>
              <Svg d={P.warning} size={26} color="#fff" sw={2}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:16,fontWeight:800,color:"#dc2626",marginBottom:4}}>
                Segnala un problema
              </div>
              <div style={{fontSize:13,color:"#9ca3af",lineHeight:1.4}}>
                Degrado, guasto, disservizio, vandalismo...
              </div>
            </div>
            <Svg d={P.chevR} size={18} color="#fca5a5" sw={2}/>
          </button>

          {/* Bottone APPREZZAMENTO */}
          <button onClick={() => handleTipo("pos")}
            style={{width:"100%",background:"#f0fdf4",border:"2px solid #86efac",
              borderRadius:18,padding:"20px 16px",cursor:"pointer",
              fontFamily:"inherit",textAlign:"left",display:"flex",alignItems:"center",gap:16}}>
            <div style={{
              width:52,height:52,borderRadius:"50%",flexShrink:0,
              background:"#16a34a",display:"flex",alignItems:"center",justifyContent:"center",
              boxShadow:"0 0 0 4px #86efac40",
            }}>
              <Svg d={P.checkCircle} size={26} color="#fff" sw={2}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:16,fontWeight:800,color:"#16a34a",marginBottom:4}}>
                Esprimi un apprezzamento
              </div>
              <div style={{fontSize:13,color:"#9ca3af",lineHeight:1.4}}>
                Ottimo stato, problema risolto, servizio eccellente...
              </div>
            </div>
            <Svg d={P.chevR} size={18} color="#86efac" sw={2}/>
          </button>
        </div>
      )}

      {/* STEP 1: Categoria problema (solo per neg) */}
      {step === 1 && bene && tipo === "neg" && (
        <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,background:"#f5f6f7",
            borderRadius:12,padding:"10px 12px",marginBottom:14}}>
            <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,background:beneColor,
              overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
              {beneAvatar
                ? <img src={beneAvatar} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                : <Svg d={P[ICO_FOR_TYPE[bene.type]||"tool"]} size={16} color="#fff" sw={1.8}/>
              }
            </div>
            <span style={{fontSize:14,fontWeight:600,color:"#0f1419",flex:1}}>{bene.name}</span>
            <button onClick={() => setStep(0)}
              style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"#536471",fontFamily:"inherit",fontWeight:600}}>
              Cambia
            </button>
          </div>
          <p style={{fontSize:13,color:"#536471",marginBottom:12}}>Cosa non va?</p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {problemiList.map(([label, cat]) => (
              <button key={cat} onClick={() => handleProblema([label, cat])}
                style={{background:"#fff",border:"1.5px solid #eff3f4",borderRadius:14,
                  padding:"14px 12px",cursor:"pointer",fontFamily:"inherit",
                  textAlign:"left",fontSize:13,fontWeight:600,color:"#0f1419",
                  boxShadow:"0 1px 3px rgba(0,0,0,.05)"}}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Segnalazioni esistenti */}
      {step === 2 && bene && problema && (
        <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px"}}>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
            <span style={{fontSize:12,fontWeight:600,color:"#fff",background:beneColor,borderRadius:20,padding:"4px 12px"}}>{bene.name}</span>
            <span style={{fontSize:12,fontWeight:600,color:beneColor,border:`1.5px solid ${beneColor}`,borderRadius:20,padding:"3px 11px"}}>{problema[0]}</span>
          </div>

          {segEsistenti.length > 0 ? (
            <>
              <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:4}}>
                Segnalazioni aperte su questo bene
              </div>
              <div style={{fontSize:12,color:"#536471",marginBottom:12,lineHeight:1.4}}>
                Controlla se il problema e gia presente. Conferma invece di duplicare.
              </div>
              {segEsistenti.map(s => {
                const isSame = s.label === problema[0] || s.categoria === problema[1];
                return (
                  <div key={s.id} style={{
                    background:isSame?"#fffbeb":"#fff",
                    border:`1.5px solid ${isSame?"#fbbf24":"#eff3f4"}`,
                    borderRadius:14,padding:"12px 14px",marginBottom:10,
                    boxShadow:"0 1px 3px rgba(0,0,0,.04)"}}>
                    {isSame && (
                      <div style={{fontSize:11,fontWeight:700,color:"#d97706",marginBottom:6,textTransform:"uppercase",letterSpacing:".4px"}}>
                        Problema simile al tuo
                      </div>
                    )}
                    <div style={{fontSize:14,fontWeight:700,color:"#0f1419",marginBottom:3}}>{s.label}</div>
                    <div style={{fontSize:13,color:"#536471",marginBottom:8,lineHeight:1.4}}>{s.testo}</div>
                    {s.foto && (
                      <div style={{borderRadius:10,overflow:"hidden",marginBottom:8}}>
                        <img src={s.foto} alt="" style={{width:"100%",maxHeight:120,objectFit:"cover",display:"block"}}/>
                      </div>
                    )}
                    <div style={{fontSize:11,color:"#adb5bd",marginBottom:10}}>
                      {s.autore} {"·"} {formatDate(s.data)} {"·"} {s.confermeDa.length} conferme
                    </div>
                    <div style={{display:"flex",gap:8}}>
                      <button onClick={() => { onSubmit({confirmsId:s.id,beneId:bene.id}); setStep(4); setTimeout(onClose,1800); }}
                        style={{flex:2,background:beneColor,color:"#fff",border:"none",
                          borderRadius:10,padding:"9px",fontSize:13,fontWeight:700,
                          cursor:"pointer",fontFamily:"inherit",display:"flex",
                          alignItems:"center",justifyContent:"center",gap:6}}>
                        <Svg d={P.checkCircle} size={14} color="#fff" sw={2}/>
                        Conferma
                      </button>
                      <button onClick={() => { onSubmit({commentId:s.id,beneId:bene.id}); setStep(4); setTimeout(onClose,1800); }}
                        style={{flex:1,background:"#f5f6f7",color:"#0f1419",border:"none",
                          borderRadius:10,padding:"9px",fontSize:13,fontWeight:600,
                          cursor:"pointer",fontFamily:"inherit"}}>
                        Commenta
                      </button>
                    </div>
                  </div>
                );
              })}
              <div style={{borderTop:"1px solid #eff3f4",paddingTop:14,marginTop:4}}>
                <div style={{fontSize:12,color:"#536471",marginBottom:10,textAlign:"center"}}>
                  Il tuo problema non c e ancora?
                </div>
                <button onClick={() => setStep(3)}
                  style={{width:"100%",background:"#212529",color:"#fff",border:"none",
                    borderRadius:12,padding:"12px",fontSize:14,fontWeight:700,
                    cursor:"pointer",fontFamily:"inherit",display:"flex",
                    alignItems:"center",justifyContent:"center",gap:8}}>
                  <Svg d={P.warning} size={16} color="#fff" sw={2}/>
                  Nuova segnalazione
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={{textAlign:"center",padding:"20px 0 16px"}}>
                <div style={{fontSize:13,color:"#536471",marginBottom:16,lineHeight:1.4}}>
                  Nessuna segnalazione aperta su {bene.name}. Segnala il problema.
                </div>
              </div>
              <button onClick={() => setStep(3)}
                style={{width:"100%",background:beneColor,color:"#fff",border:"none",
                  borderRadius:14,padding:"15px",fontSize:15,fontWeight:700,
                  cursor:"pointer",fontFamily:"inherit",display:"flex",
                  alignItems:"center",justifyContent:"center",gap:8}}>
                <Svg d={P.warning} size={18} color="#fff" sw={2}/>
                Segnala subito
              </button>
            </>
          )}
        </div>
      )}

      {/* STEP 3: Dettagli */}
      {step === 3 && bene && problema && (
        <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px"}}>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
            <span style={{fontSize:12,fontWeight:600,color:"#fff",background:beneColor,borderRadius:20,padding:"4px 12px"}}>{bene.name}</span>
            <span style={{fontSize:12,fontWeight:600,color:beneColor,border:`1.5px solid ${beneColor}`,borderRadius:20,padding:"3px 11px"}}>{problema[0]}</span>
          </div>
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:8}}>Foto (opzionale)</div>
          {foto ? (
            <div style={{position:"relative",borderRadius:14,overflow:"hidden",border:"1.5px solid #eff3f4",marginBottom:14}}>
              <img src={foto} alt="" style={{width:"100%",maxHeight:200,objectFit:"cover",display:"block"}}/>
              <button onClick={() => setFoto(null)}
                style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,.6)",
                  border:"none",borderRadius:"50%",width:28,height:28,cursor:"pointer",
                  color:"#fff",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>
                x
              </button>
            </div>
          ) : (
            <label style={{display:"flex",alignItems:"center",justifyContent:"center",
              gap:8,height:90,border:"2px dashed #dee2e6",borderRadius:14,marginBottom:14,
              cursor:"pointer",color:"#536471",fontSize:14,fontWeight:600}}>
              <Svg d={P.upload} size={20} color="#adb5bd" sw={1.8}/>
              Aggiungi foto
              <input type="file" accept="image/*" capture="environment"
                onChange={handleFoto} style={{display:"none"}}/>
            </label>
          )}
          <div style={{fontSize:13,fontWeight:700,color:"#0f1419",marginBottom:8}}>Descrizione (opzionale)</div>
          <textarea value={testo} onChange={e => setTesto(e.target.value)}
            placeholder={"Descrivi brevemente il problema..."}
            rows={3}
            style={{width:"100%",background:"#f5f6f7",border:"none",borderRadius:12,
              padding:"12px",fontSize:14,fontFamily:"inherit",color:"#0f1419",
              outline:"none",resize:"none",boxSizing:"border-box",lineHeight:1.4,marginBottom:18}}
          />
          <button onClick={handleSubmit}
            style={{width:"100%",background:beneColor,color:"#fff",border:"none",
              borderRadius:14,padding:"16px",fontSize:16,fontWeight:700,
              cursor:"pointer",fontFamily:"inherit",display:"flex",
              alignItems:"center",justifyContent:"center",gap:8}}>
            <Svg d={P.warning} size={18} color="#fff" sw={2}/>
            Invia segnalazione
          </button>
          <p style={{textAlign:"center",fontSize:11,color:"#adb5bd",marginTop:8}}>
            Visibile a tutti {"·"} {"+"}10 punti
          </p>
        </div>
      )}

      {/* STEP 4: Conferma */}
      {step === 4 && (
        <div style={{flex:1,display:"flex",flexDirection:"column",
          alignItems:"center",justifyContent:"center",padding:32}}>
          <div style={{
            width:80,height:80,borderRadius:"50%",marginBottom:20,
            background: tipo==="pos" ? "#dcfce7" : "#fee2e2",
            display:"flex",alignItems:"center",justifyContent:"center",
          }}>
            <div style={{
              width:60,height:60,borderRadius:"50%",
              background:tipo==="pos"?"#16a34a":"#dc2626",
              display:"flex",alignItems:"center",justifyContent:"center",
              boxShadow:`0 0 0 6px ${tipo==="pos"?"#86efac60":"#fca5a560"}`,
            }}>
              <Svg d={tipo==="pos"?P.checkCircle:P.warning} size={30} color="#fff" sw={2}/>
            </div>
          </div>
          <div style={{fontSize:22,fontWeight:800,color:"#0f1419",marginBottom:8}}>
            {tipo==="pos" ? "Grazie!" : "Segnalazione inviata!"}
          </div>
          <div style={{fontSize:14,color:"#536471",textAlign:"center",lineHeight:1.5}}>
            {tipo==="pos"
              ? "Il tuo apprezzamento e visibile nel feed."
              : "La tua segnalazione e visibile nel feed."}
          </div>
          <div style={{
            marginTop:20,borderRadius:12,padding:"10px 20px",
            fontSize:14,fontWeight:700,
            background:tipo==="pos"?"#f0fdf4":"#fff5f5",
            color:tipo==="pos"?"#16a34a":"#dc2626",
          }}>
            {"+"}10 punti guadagnati
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [mainTab, setMainTab] = useState("segn");
  const [sel, setSel] = useState(null);
  const [feedTab, setFeedTab] = useState("vicine");
  const [segnalazioni, setSegnalazioni] = useState(SEGN_SEED);

  // Dynamic score computed from segnalazioni state
  function scoreOf(beneId) {
    return computeElasticScore(beneId, segnalazioni);
  }
  // Precompute all scores for sorting
  function beniConScore() {
    return BENI.map(b => ({...b, score: scoreOf(b.id)}));
  }
  const [expandedSeg, setExpandedSeg] = useState(null);
  const [replyTarget, setReplyTarget] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [beniSearch, setBeniSearch] = useState("");
  const [beniFiltro, setBeniFiltro] = useState("tutti");
  const [filtroZona, setFiltroZona] = useState(null);
  const [beniOrdine, setBeniOrdine] = useState("vicini");
  const [favs, setFavs] = useState({});
  const [detTab, setDetTab] = useState("segn");
  const [showProfile, setShowProfile] = useState(null);
  const [showLavori, setShowLavori] = useState(null); // maint obj when viewing lavori detail
  const [showMaint, setShowMaint] = useState(false);
  const [showNuova, setShowNuova] = useState(false);
  const [nuovaBenePresel, setNuovaBenePresel] = useState(null);
  const [avatars, setAvatars] = useState({
    1: PARCO_AVATAR,
    2: PORTA_NORD_AVATAR,
    3: CICLABILE_LIDO_AVATAR,
    4: PARCHEGGIO_AVATAR,
    5: BIBLIOTECA_AVATAR,
    6: PARCO_RITA_AVATAR,
    7: CICLABILE_MARINA_AVATAR,
    9: URP_AVATAR,
  });

  // ---- helpers ----
  const allSegs = Object.entries(segnalazioni).flatMap(([bId, list]) =>
    list.map(s => ({...s, bene: BENI.find(b => b.id === parseInt(bId))}))
  );

  function isCustodian(beneId) {
    return (CUSTODIAN_SEED[beneId] || []).slice(0,3).some(c => c.hash === USER_HASH);
  }

  function confermaSegnalazione(beneId, segId) {
    setSegnalazioni(prev => {
      const list = (prev[beneId] || []).map(s =>
        s.id === segId && !s.confermeDa.includes(USER_HASH)
          ? {...s, confermeDa:[...s.confermeDa, USER_HASH]}
          : s
      );
      return {...prev, [beneId]: list};
    });
  }

  function eliminaSegnalazione(beneId, segId) {
    setSegnalazioni(prev => {
      const list = (prev[beneId] || []).filter(s => s.id !== segId);
      return {...prev, [beneId]: list};
    });
    setExpandedSeg(null);
  }

  function inviaRisposta(beneId, segId) {
    if (replyText.trim().length < 3) return;
    setSegnalazioni(prev => {
      const list = (prev[beneId] || []).map(s =>
        s.id === segId
          ? {...s, risposte:[...(s.risposte||[]), {
              autore:"Tu", testo:replyText.trim(),
              data:new Date().toLocaleDateString("it-IT"), isMe:true
            }]}
          : s
      );
      return {...prev, [beneId]: list};
    });
    setReplyText(""); setReplyTarget(null);
  }

  function handleNuovaSegnalazione(payload) {
    if (payload.confirmsId) {
      confermaSegnalazione(payload.beneId, payload.confirmsId);
      return;
    }
    if (payload.commentId) {
      confermaSegnalazione(payload.beneId, payload.commentId);
      return;
    }
    const nuova = {
      id: "s" + Date.now(),
      beneId: payload.beneId,
      tipo: payload.tipo || "neg",
      label: payload.label,
      categoria: payload.categoria,
      testo: payload.testo,
      autore: "Giulia Ferretti",
      data: new Date().toLocaleDateString("it-IT"),
      confermeDa: [],
      risolto: false,
      foto: payload.foto || null,
      risposte: [],
    };
    setSegnalazioni(prev => ({
      ...prev,
      [payload.beneId]: [...(prev[payload.beneId] || []), nuova],
    }));
  }

  // Mark neg->risolto = convert to pos
  function risolviSegnalazione(beneId, segId) {
    setSegnalazioni(prev => {
      const list = (prev[beneId] || []).map(s =>
        s.id === segId ? {...s, risolto:true, tipo:"pos",
          label: s.label + " (risolto)",
          rispostaSistema: "Problema risolto. Ora contribuisce positivamente allo score."
        } : s
      );
      return {...prev, [beneId]: list};
    });
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div style={{
      width:390, maxWidth:"100%", height:"100vh", margin:"0 auto",
      background:"#fff", display:"flex", flexDirection:"column",
      fontFamily:"'Inter',sans-serif", position:"relative", overflow:"hidden",
    }}>

      {/* ---- TAB CONTENT ---- */}
      <div style={{flex:1, overflow:"hidden", position:"relative"}}>

        {/* ===================== SEGNALAZIONI TAB ===================== */}
        {mainTab === "segn" && !sel && (() => {
          const mia = s => s.autore === "Tu";
          const sorted =
            feedTab==="vicine"     ? [...allSegs].sort((a,b) => new Date(b.data.split("/").reverse().join("-")) - new Date(a.data.split("/").reverse().join("-"))) :
            feedTab==="hot"        ? [...allSegs].sort((a,b) => ((b.risposte?.length||0)+(b.confermeDa?.length||0)) - ((a.risposte?.length||0)+(a.confermeDa?.length||0))) :
            feedTab==="recenti"    ? [...allSegs].sort((a,b) => new Date(b.data.split("/").reverse().join("-")) - new Date(a.data.split("/").reverse().join("-"))) :
            allSegs.filter(mia);

          return (
            <div style={{position:"absolute",inset:0,overflowY:"auto",background:"#fff"}}>
              {/* sticky tabs */}
              <div style={{position:"sticky",top:0,zIndex:20,background:"#fff",borderBottom:"1px solid #eff3f4"}}>
                
                <div style={{display:"flex"}}>
                  {[["vicine","Vicine"],["hot","Hot"],["recenti","Recenti"],["mie","Le mie"]].map(([k,l]) => (
                    <button key={k} onClick={() => setFeedTab(k)} style={{
                      flex:1, padding:"12px 4px", background:"none", border:"none",
                      cursor:"pointer", fontFamily:"inherit", fontSize:14, fontWeight:700,
                      color:feedTab===k ? "#0f1419" : "#536471",
                      borderBottom:`3px solid ${feedTab===k ? "#0f1419" : "transparent"}`,
                    }}>{l}</button>
                  ))}
                </div>
              </div>

              {/* feed */}
              <div style={{paddingBottom:80}}>
                {sorted.length === 0 && (
                  <div style={{textAlign:"center",padding:"48px 24px",color:"#adb5bd",fontSize:14}}>
                    Nessuna segnalazione.
                  </div>
                )}
                {sorted.map(s => {
                  const b = s.bene;
                  const tax = b ? TAXONOMY[b.type] : null;
                  const color = tax?.color || "#6c757d";
                  const nRisp = s.risposte?.length || 0;
                  const nConf = s.confermeDa?.length || 0;
                  const haConf = s.confermeDa?.includes(USER_HASH);
                  const isOpen = expandedSeg === s.id;
                  const amCust = s.beneId && isCustodian(s.beneId);
                  const dStr = formatDate(s.data);

                  return (
                    <div key={s.id} style={{borderBottom:"1px solid #eff3f4",padding:"12px 16px 0"}}>
                      <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>

                        {/* avatar with tipo-colored border */}
                        {(() => {
                          const tipoCol = (s.tipo==="pos"||s.risolto) ? "#16a34a" : "#dc2626";
                          const borderW = 3;
                          return (
                            <button onClick={() => b && setSel(b)} style={{flexShrink:0,background:"none",border:"none",cursor:b?"pointer":"default",padding:0,marginTop:2}}>
                              <div style={{
                                width:46,height:46,borderRadius:"50%",
                                padding:borderW,
                                background:tipoCol,
                                display:"inline-flex",flexShrink:0,
                              }}>
                                <div style={{width:"100%",height:"100%",borderRadius:"50%",overflow:"hidden",background:color,display:"flex",alignItems:"center",justifyContent:"center"}}>
                                  {avatars[b?.id]
                                    ? <img src={avatars[b.id]} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                                    : <Svg d={P[ICO_FOR_TYPE[b?.type]||"tool"]} size={20} color="#fff" sw={1.8}/>
                                  }
                                </div>
                              </div>
                            </button>
                          );
                        })()}

                        {/* content */}
                        <div style={{flex:1,minWidth:0}}>
                          {/* header — nome bene su riga intera, poi autore e data */}
                          <div style={{marginBottom:3}}>
                            <button onClick={() => b && setSel(b)} style={{background:"none",border:"none",padding:0,cursor:b?"pointer":"default",fontFamily:"inherit",textAlign:"left"}}>
                              <span style={{fontSize:15,fontWeight:700,color:"#0f1419",lineHeight:1.3,display:"block"}}>
                                {b?.name || "Bene pubblico"}
                              </span>
                            </button>
                            <div style={{display:"flex",alignItems:"center",gap:4,marginTop:1}}>
                              {amCust && (
                                <span style={{display:"inline-flex",alignItems:"center",background:"#f59e0b",borderRadius:"50%",width:14,height:14,flexShrink:0,justifyContent:"center",fontSize:7}}>
                                  {"🏆"}
                                </span>
                              )}
                              <span style={{fontSize:12,color:"#536471",whiteSpace:"nowrap"}}>
                                {s.autore}
                              </span>
                              <span style={{fontSize:12,color:"#adb5bd"}}>{"·"}</span>
                              <span style={{fontSize:12,color:"#adb5bd",whiteSpace:"nowrap"}}>
                                {dStr}
                              </span>
                            </div>
                          </div>

                          {/* testo segnalazione — senza label tipo */}
                          <div style={{marginBottom:6}}>
                            <div style={{fontSize:15,color:"#0f1419",lineHeight:1.45}}>
                              {s.testo}
                            </div>
                          </div>

                          {/* photo */}
                          {s.foto && (
                            <div style={{borderRadius:14,overflow:"hidden",marginBottom:4,border:"1px solid #e7e7e7"}}>
                              <img src={s.foto} alt="" style={{width:"100%",maxHeight:260,objectFit:"cover",display:"block"}}/>
                            </div>
                          )}

                          {/* actions */}
                          <div style={{display:"flex",alignItems:"center",paddingBottom:8,marginTop:4}}>
                            {/* confirm — thumb up/down based on tipo */}
                            <button onClick={() => !haConf && confermaSegnalazione(s.beneId, s.id)}
                              style={{display:"flex",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",padding:"4px 12px 4px 0",fontFamily:"inherit",
                                color:haConf?(s.tipo==="pos"||s.risolto?"#16a34a":"#dc2626"):"#536471"}}>
                              <div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                                background:haConf?(s.tipo==="pos"||s.risolto?"#f0fdf4":"#fff5f5"):"transparent"}}>
                                <Svg d={(s.tipo==="pos"||s.risolto)?P.thumbUp:P.thumbDown} size={17}
                                  color={haConf?(s.tipo==="pos"||s.risolto?"#16a34a":"#dc2626"):"#536471"} sw={2}/>
                              </div>
                              {nConf > 0 && <span style={{fontSize:13,color:haConf?(s.tipo==="pos"||s.risolto?"#16a34a":"#dc2626"):"#536471"}}>{nConf}</span>}
                            </button>

                            {/* comment */}
                            <button onClick={() => { setExpandedSeg(isOpen ? null : s.id); setReplyTarget(isOpen ? null : s.id); }}
                              style={{display:"flex",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",padding:"4px 12px 4px 0",fontFamily:"inherit",color:isOpen?"#1d9bf0":"#536471"}}>
                              <div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",background:isOpen?"#e8f5fe":"transparent"}}>
                                <Svg d={P.bubble} size={17} color={isOpen?"#1d9bf0":"#536471"} sw={1.8}/>
                              </div>
                              {nRisp > 0 && <span style={{fontSize:13,color:isOpen?"#1d9bf0":"#536471"}}>{nRisp}</span>}
                            </button>

                            {/* share */}
                            <button style={{display:"flex",alignItems:"center",background:"none",border:"none",cursor:"pointer",padding:"4px 12px 4px 0",fontFamily:"inherit"}}>
                              <div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
                                <Svg d={P.upload} size={17} color="#536471" sw={1.8}/>
                              </div>
                            </button>

                            {/* custodian: mark resolved (only for neg, not already resolved) */}
                            {amCust && s.tipo==="neg" && !s.risolto && (
                              <button onClick={() => risolviSegnalazione(s.beneId, s.id)}
                                style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:4,
                                  background:"#f0fdf4",border:"1px solid #86efac",borderRadius:20,
                                  cursor:"pointer",padding:"4px 10px",fontFamily:"inherit",
                                  fontSize:12,fontWeight:700,color:"#16a34a"}}>
                                Risolto
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* expanded comments */}
                      {isOpen && (
                        <div style={{borderTop:"1px solid #eff3f4",paddingTop:12,paddingBottom:4,marginLeft:56}}>
                          {s.risposte && s.risposte.length > 0 && (
                            <div style={{marginBottom:10}}>
                              {s.risposte.map((r, ri) => (
                                <div key={ri} style={{display:"flex",gap:8,marginBottom:10,alignItems:"flex-start"}}>
                                  <div style={{width:30,height:30,borderRadius:"50%",flexShrink:0,background:r.isMe?"#0f1419":"#e9ecef",display:"flex",alignItems:"center",justifyContent:"center"}}>
                                    <span style={{fontSize:9,fontWeight:800,color:r.isMe?"#fff":"#536471"}}>
                                      {r.isMe ? "Tu" : r.autore.slice(0,2)}
                                    </span>
                                  </div>
                                  <div style={{flex:1}}>
                                    <span style={{fontSize:13,fontWeight:700,color:"#0f1419"}}>{r.isMe ? "Tu" : r.autore}</span>
                                    <span style={{fontSize:12,color:"#536471",marginLeft:6}}>{r.data}</span>
                                    <div style={{fontSize:14,color:"#0f1419",lineHeight:1.45,marginTop:3}}>{r.testo}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          <div style={{display:"flex",gap:8,alignItems:"flex-start",paddingBottom:12}}>
                            <div style={{width:30,height:30,borderRadius:"50%",flexShrink:0,background:"#0f1419",display:"flex",alignItems:"center",justifyContent:"center"}}>
                              <span style={{fontSize:9,fontWeight:800,color:"#fff"}}>Tu</span>
                            </div>
                            <div style={{flex:1,borderBottom:"1px solid #eff3f4",paddingBottom:8}}>
                              <textarea value={replyText} onChange={e => setReplyText(e.target.value)}
                                placeholder="Aggiungi un commento" rows={1}
                                style={{width:"100%",background:"none",border:"none",outline:"none",resize:"none",fontSize:15,fontFamily:"inherit",color:"#0f1419",lineHeight:1.4,boxSizing:"border-box"}}
                              />
                              <div style={{display:"flex",justifyContent:"flex-end",paddingTop:6}}>
                                <button onClick={() => inviaRisposta(s.beneId, s.id)} disabled={replyText.trim().length < 3}
                                  style={{background:replyText.trim().length>=3?"#0f1419":"#cfd9de",color:"#fff",border:"none",borderRadius:20,padding:"6px 16px",fontSize:13,fontWeight:700,cursor:replyText.trim().length>=3?"pointer":"not-allowed",fontFamily:"inherit"}}>
                                  Rispondi
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* ===================== BENI TAB ===================== */}
        {mainTab === "beni" && !sel && (() => {
          let list = beniConScore().filter(b => {
            if (beniSearch.trim().length > 1 &&
              !b.name.toLowerCase().includes(beniSearch.toLowerCase()) &&
              !b.indirizzo.toLowerCase().includes(beniSearch.toLowerCase())) return false;
            if (beniFiltro === "preferiti") return !!favs[b.id];
            if (beniFiltro !== "tutti") return b.type === beniFiltro;
            if (filtroZona) return BENE_ZONA[b.id] === filtroZona;
            return true;
          });
          if (beniOrdine === "migliori") list = [...list].sort((a,b) => b.score - a.score);
          else if (beniOrdine === "peggiori") list = [...list].sort((a,b) => a.score - b.score);

          return (
            <div style={{position:"absolute",inset:0,overflowY:"auto",background:"#f0f2f5"}}>
              {/* header */}
              <div style={{position:"sticky",top:0,zIndex:20,background:"#fff",borderBottom:"1px solid #eff3f4"}}>
                
                <div style={{padding:"8px 16px 0"}}>
                  <div style={{background:"#f0f2f5",borderRadius:24,padding:"9px 14px",display:"flex",alignItems:"center",gap:8}}>
                    <Svg d={P.search} size={16} color="#adb5bd"/>
                    <input value={beniSearch} onChange={e => setBeniSearch(e.target.value)}
                      placeholder="Cerca bene pubblico..."
                      style={{flex:1,background:"none",border:"none",outline:"none",fontSize:14,fontFamily:"inherit",color:"#212529"}}
                    />
                    {beniSearch && <button onClick={() => setBeniSearch("")} style={{background:"none",border:"none",cursor:"pointer",color:"#adb5bd",fontSize:18,padding:0}}>{"x"}</button>}
                  </div>
                </div>
                {/* Filter row 1: tipo + ordina */}
                <div style={{display:"flex",gap:8,padding:"8px 16px 4px"}}>
                  <div style={{flex:1,position:"relative"}}>
                    <select value={beniFiltro} onChange={e => setBeniFiltro(e.target.value)}
                      style={{width:"100%",appearance:"none",background:"#f0f2f5",border:"none",borderRadius:10,padding:"7px 30px 7px 12px",fontSize:13,fontWeight:600,color:"#212529",fontFamily:"inherit",cursor:"pointer",outline:"none"}}>
                      <option value="tutti">Tutti i tipi</option>
                      <option value="preferiti">Preferiti</option>
                      <option value="Area verde">Verde urbano</option>
                      <option value="Strada / Piazza">Strade e Piazze</option>
                      <option value="Pista ciclabile">Piste ciclabili</option>
                      <option value="Parcheggio pubblico">Parcheggi</option>
                      <option value="Scuola / Biblioteca">Scuole e Biblioteche</option>
                      <option value="Ufficio pubblico">Uffici pubblici</option>
                    </select>
                    <div style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}>
                      <Svg d={P.chevDown} size={14} color="#6c757d" sw={2}/>
                    </div>
                  </div>
                  <div style={{flex:1,position:"relative"}}>
                    <select value={beniOrdine} onChange={e => setBeniOrdine(e.target.value)}
                      style={{width:"100%",appearance:"none",background:"#f0f2f5",border:"none",borderRadius:10,padding:"7px 30px 7px 12px",fontSize:13,fontWeight:600,color:"#212529",fontFamily:"inherit",cursor:"pointer",outline:"none"}}>
                      <option value="vicini">Piu vicini</option>
                      <option value="migliori">Migliori</option>
                      <option value="peggiori">Peggiori</option>
                    </select>
                    <div style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}>
                      <Svg d={P.chevDown} size={14} color="#6c757d" sw={2}/>
                    </div>
                  </div>
                </div>
                {/* Filter row 2: zona */}
                <div style={{padding:"0 16px 10px"}}>
                  <div style={{position:"relative"}}>
                    <select value={filtroZona || ""} onChange={e => setFiltroZona(e.target.value || null)}
                      style={{width:"100%",appearance:"none",
                        background: filtroZona ? "#eff6ff" : "#f0f2f5",
                        border: filtroZona ? "1.5px solid #bfdbfe" : "none",
                        borderRadius:10,padding:"7px 30px 7px 12px",
                        fontSize:13,fontWeight:filtroZona?700:600,
                        color:filtroZona?"#1d4ed8":"#212529",
                        fontFamily:"inherit",cursor:"pointer",outline:"none"}}>
                      <option value="">Tutte le zone</option>
                      {ZONE_LIST.map(z => (
                        <option key={z.id} value={z.id}>{z.label}</option>
                      ))}
                    </select>
                    <div style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}>
                      <Svg d={P.chevDown} size={14} color={filtroZona?"#1d4ed8":"#6c757d"} sw={2}/>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{paddingBottom:80}}>
                {filtroZona && (
                  <div style={{display:"flex",alignItems:"center",gap:8,
                    padding:"8px 16px",background:"#eff6ff",
                    borderBottom:"1px solid #bfdbfe"}}>
                    <span style={{fontSize:13,color:"#1d4ed8",fontWeight:600,flex:1}}>
                      {"🗺️"} {ZONE_LIST.find(z=>z.id===filtroZona)?.label || filtroZona}
                    </span>
                    <button onClick={() => setFiltroZona(null)}
                      style={{background:"none",border:"none",cursor:"pointer",
                        fontSize:13,color:"#1d4ed8",fontWeight:700,fontFamily:"inherit",
                        padding:"2px 0"}}>
                      Rimuovi filtro {"×"}
                    </button>
                  </div>
                )}
                {list.length === 0 && (
                  <div style={{textAlign:"center",padding:"48px 24px",color:"#adb5bd",fontSize:14}}>Nessun bene trovato.</div>
                )}
                {list.map(b => {
                  const tax = TAXONOMY[b.type];
                  const bColor = tax.color;
                  const nSegs = (segnalazioni[b.id] || []).length;
                  const bAvatar = avatars[b.id] || null;

                  return (
                    <button key={b.id} onClick={() => setSel(b)}
                      style={{width:"100%",background:"#fff",border:"none",borderBottom:"1px solid #eff3f4",padding:"10px 0 10px 16px",display:"flex",alignItems:"stretch",gap:0,cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>

                      <div style={{width:44,height:44,borderRadius:"50%",overflow:"hidden",flexShrink:0,background:bColor,border:`2px solid ${bColor}44`,alignSelf:"center",display:"flex",alignItems:"center",justifyContent:"center",marginRight:12}}>
                        {bAvatar
                          ? <img src={bAvatar} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                          : <Svg d={P[ICO_FOR_TYPE[b.type]||"tool"]} size={20} color="#fff" sw={1.8}/>
                        }
                      </div>

                      <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",justifyContent:"center",gap:1}}>
                        <span style={{fontSize:15,fontWeight:700,color:"#0f1419",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",lineHeight:1.2}}>
                          {b.name}
                        </span>
                        <span style={{fontSize:12,color:"#536471",lineHeight:1.3}}>
                          {b.type} {"·"} {b.dist}
                        </span>
                        {(nSegs > 0 || b.maint) && (
                          <div style={{display:"flex",alignItems:"center",gap:8,marginTop:4}}>
                            {nSegs > 0 && (
                              <span style={{display:"flex",alignItems:"center",gap:3,fontSize:12,color:"#536471"}}>
                                <Svg d={P.warning} size={14} color="#536471" sw={1.8}/>
                                {nSegs}
                              </span>
                            )}
                            {b.maint && !b.maintDelayed && (
                              <span style={{fontSize:11,fontWeight:600,color:"#856404",background:"#fff3cd",borderRadius:20,padding:"1px 8px"}}>
                                Lavori
                              </span>
                            )}
                            {b.maintDelayed && (
                              <span style={{fontSize:11,fontWeight:600,color:"#dc2626",background:"#fef2f2",borderRadius:20,padding:"1px 8px"}}>
                                Ritardo lavori
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div style={{width:52,flexShrink:0,background:scoreColor(b.score),display:"flex",alignItems:"center",justifyContent:"center",marginLeft:12}}>
                        <span style={{fontSize:20,fontWeight:900,color:"#fff",letterSpacing:"-1px"}}>
                          {b.score.toFixed(1)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* ===================== BENE DETAIL ===================== */}
        {sel && (() => {
          const sc = scoreOf(sel.id);
          const scColor = scoreColor(sc);
          const tax = TAXONOMY[sel.type] || {};
          const typeColor = tax.color || "#6c757d";
          const segs = segnalazioni[sel.id] || [];
          const maint = MAINTS[sel.id] || null;
          const custodians = CUSTODIAN_SEED[sel.id] || [];
          const nNeg = segs.filter(s => s.tipo==="neg" && !s.risolto).length;
          const nPos = segs.filter(s => s.tipo==="pos" || s.risolto).length;

          // Trend: compare recent 30d vs previous 30d score delta
          const now = new Date("2026-03-24");
          const recentSegs = segs.filter(s => {
            const p = s.data.match(/(\d+)\/(\d+)\/(\d+)/);
            if (!p) return false;
            const days = Math.floor((now - new Date(+p[3],+p[2]-1,+p[1]))/86400000);
            return days <= 30;
          });
          const trend = recentSegs.length === 0 ? 0
            : recentSegs.reduce((acc,s) => acc + (s.tipo==="pos"||s.risolto ? 1 : -1), 0);

          return (
            <div style={{position:"absolute",inset:0,overflowY:"auto",background:"#f5f6f7"}}>

              {/* ── STICKY HEADER ── */}
              <div style={{position:"sticky",top:0,zIndex:30,background:"#fff",
                borderBottom:"1px solid #eff3f4",
                display:"flex",alignItems:"center",gap:10,padding:"8px 16px 10px"}}>
                <button onClick={() => setSel(null)}
                  style={{background:"none",border:"none",cursor:"pointer",padding:4,display:"flex"}}>
                  <Svg d={P.chevL} size={22} color="#212529" sw={2}/>
                </button>
                <div style={{width:32,height:32,borderRadius:"50%",overflow:"hidden",
                  background:typeColor,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {avatars[sel.id]
                    ? <img src={avatars[sel.id]} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                    : <Svg d={P[ICO_FOR_TYPE[sel.type]||"tool"]} size={16} color="#fff" sw={1.8}/>}
                </div>
                <span style={{fontSize:15,fontWeight:700,color:"#0f1419",flex:1,
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                  {sel.name}
                </span>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sel.name+' '+sel.indirizzo)}`}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    flexShrink:0,width:34,height:34,borderRadius:10,
                    background:"#eff6ff",border:"1px solid #bfdbfe",
                    display:"flex",alignItems:"center",justifyContent:"center",
                    textDecoration:"none",
                  }}>
                  <Svg d={P.map} size={17} color="#2563eb" sw={2}/>
                </a>
              </div>



              {/* ── 2. SCORE + TREND ── */}
              <div style={{background:"#fff",margin:"10px 16px 0",borderRadius:16,
                padding:"16px 20px",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
                <div style={{display:"flex",alignItems:"center",gap:16}}>
                  {/* big score */}
                  <div style={{
                    width:72,height:72,borderRadius:18,flexShrink:0,
                    background:scColor,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    boxShadow:`0 4px 12px ${scColor}55`,
                  }}>
                    <span style={{fontSize:26,fontWeight:900,color:"#fff",letterSpacing:"-1px"}}>
                      {sc.toFixed(1)}
                    </span>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,color:"#536471",marginBottom:4}}>
                      Score cittadini
                    </div>
                    {/* trend + lavori badge on same row */}
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6,flexWrap:"wrap"}}>
                      {trend > 0 && (
                        <span style={{fontSize:12,fontWeight:700,color:"#16a34a",
                          background:"#f0fdf4",borderRadius:20,padding:"2px 8px",
                          display:"flex",alignItems:"center",gap:3}}>
                          {"↑"} In miglioramento
                        </span>
                      )}
                      {trend < 0 && (
                        <span style={{fontSize:12,fontWeight:700,color:"#dc2626",
                          background:"#fff5f5",borderRadius:20,padding:"2px 8px",
                          display:"flex",alignItems:"center",gap:3}}>
                          {"↓"} In peggioramento
                        </span>
                      )}
                      {trend === 0 && segs.length > 0 && (
                        <span style={{fontSize:12,fontWeight:600,color:"#536471",
                          background:"#f5f6f7",borderRadius:20,padding:"2px 8px"}}>
                          Stabile
                        </span>
                      )}
                      {segs.length === 0 && (
                        <span style={{fontSize:12,color:"#adb5bd"}}>Nessuna segnalazione</span>
                      )}

                    </div>
                    {/* neg/pos counter — ultimi 30 giorni con pollici */}
                    <div style={{display:"flex",gap:10,marginTop:2}}>
                      <div style={{display:"flex",alignItems:"center",gap:5}}>
                        <div style={{
                          width:28,height:28,borderRadius:8,
                          background:nNeg>0?"#fff5f5":"#f5f6f7",
                          display:"flex",alignItems:"center",justifyContent:"center",
                          border:`1.5px solid ${nNeg>0?"#fca5a5":"#dee2e6"}`,
                        }}>
                          <Svg d={P.thumbDown} size={14} color={nNeg>0?"#dc2626":"#adb5bd"} sw={2}/>
                        </div>
                        <span style={{fontSize:13,fontWeight:700,
                          color:nNeg>0?"#dc2626":"#adb5bd"}}>
                          {nNeg}
                        </span>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:5}}>
                        <div style={{
                          width:28,height:28,borderRadius:8,
                          background:nPos>0?"#f0fdf4":"#f5f6f7",
                          display:"flex",alignItems:"center",justifyContent:"center",
                          border:`1.5px solid ${nPos>0?"#86efac":"#dee2e6"}`,
                        }}>
                          <Svg d={P.thumbUp} size={14} color={nPos>0?"#16a34a":"#adb5bd"} sw={2}/>
                        </div>
                        <span style={{fontSize:13,fontWeight:700,
                          color:nPos>0?"#16a34a":"#adb5bd"}}>
                          {nPos}
                        </span>
                      </div>
                      <span style={{fontSize:11,color:"#adb5bd",alignSelf:"center"}}>
                        ultimi 30 gg
                      </span>
                    </div>
                  </div>
                </div>

                {/* AI situazione — generata dinamicamente */}
                <AISituazione sel={sel} segs={segs} maint={maint} sc={sc} trend={trend}/>
              </div>

              {/* ── 1b. LAVORI: blocco grande cliccabile ── */}
              {maint && (
                <button onClick={() => setShowLavori(maint)}
                  style={{
                    width:"calc(100% - 32px)",margin:"10px 16px 0",
                    background:maint.scaduta?"#fef2f2":maint.dataInizio>="2026"?"#eff6ff":"#fffbeb",
                    border:`1.5px solid ${maint.scaduta?"#fca5a5":maint.dataInizio>="2026"?"#bfdbfe":"#fde68a"}`,
                    borderRadius:16,padding:"14px 16px",
                    display:"flex",alignItems:"center",gap:14,
                    cursor:"pointer",fontFamily:"inherit",textAlign:"left",
                    boxShadow:"0 1px 4px rgba(0,0,0,.06)",
                  }}>
                  {/* icona */}
                  <div style={{
                    width:48,height:48,borderRadius:14,flexShrink:0,
                    background:maint.scaduta?"#dc2626":maint.dataInizio>="2026"?"#2563eb":"#d97706",
                    display:"flex",alignItems:"center",justifyContent:"center",
                  }}>
                    <Svg d={P.hardhat} size={26} color="#fff" sw={1.8}/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:15,fontWeight:800,
                      color:maint.scaduta?"#dc2626":maint.dataInizio>="2026"?"#1d4ed8":"#92400e",
                      marginBottom:2}}>
                      {maint.scaduta
                        ? "Lavori in Ritardo"
                        : maint.dataInizio>="2026"
                          ? "Lavori Previsti"
                          : "Lavori in Corso"}
                    </div>
                    <div style={{fontSize:12,color:"#536471"}}>
                      {maint.titolo} {"·"} {maint.dataInizio} {"→"} {maint.dataFine}
                    </div>
                    {maint.delta > 0 && (
                      <div style={{fontSize:11,color:"#dc2626",fontWeight:600,marginTop:2}}>
                        {"+"}{maint.delta}{"% rispetto al preventivo"}
                      </div>
                    )}
                  </div>
                  <Svg d={P.chevR} size={18} color={maint.scaduta?"#fca5a5":maint.dataInizio>="2026"?"#93c5fd":"#fde68a"} sw={2}/>
                </button>
              )}

              {/* ── 3. RESPONSABILI (3 gruppi cliccabili) ── */}
              <div style={{margin:"10px 16px 0"}}>
                <div style={{fontSize:11,fontWeight:700,color:"#adb5bd",
                  textTransform:"uppercase",letterSpacing:".6px",
                  marginBottom:8,paddingLeft:4}}>
                  Responsabili
                </div>

                {/* A) Responsabili comunali */}
                {sel.rispId && STAKEHOLDERS_FULL[sel.rispId] && (
                  <div style={{marginBottom:8}}>
                    <div style={{fontSize:10,fontWeight:700,color:"#2563eb",
                      textTransform:"uppercase",letterSpacing:".5px",
                      marginBottom:4,paddingLeft:2}}>
                      Responsabili comunali
                    </div>
                    <button onClick={() => setShowProfile(STAKEHOLDERS_FULL[sel.rispId])}
                      style={{width:"100%",background:"#fff",borderRadius:14,
                        border:"1px solid #eff3f4",boxShadow:"0 1px 4px rgba(0,0,0,.06)",
                        padding:"12px 14px",display:"flex",alignItems:"center",gap:12,
                        cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                      <div style={{width:40,height:40,borderRadius:12,background:"#2563eb",
                        flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <Svg d={P.building} size={18} color="#fff" sw={1.8}/>
                      </div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:14,fontWeight:700,color:"#0f1419",
                          whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                          {STAKEHOLDERS_FULL[sel.rispId].nome}
                        </div>
                        <div style={{fontSize:12,color:"#536471",marginTop:1}}>
                          {STAKEHOLDERS_FULL[sel.rispId].ruolo}
                        </div>
                      </div>
                      <Svg d={P.chevR} size={16} color="#adb5bd" sw={2}/>
                    </button>
                  </div>
                )}

                {/* B) Aziende Private */}
                {sel.dittaId && STAKEHOLDERS_FULL[sel.dittaId] && (
                  <div style={{marginBottom:8}}>
                    <div style={{fontSize:10,fontWeight:700,color:"#d97706",
                      textTransform:"uppercase",letterSpacing:".5px",
                      marginBottom:4,paddingLeft:2}}>
                      Aziende Private
                    </div>
                    <button onClick={() => setShowProfile(STAKEHOLDERS_FULL[sel.dittaId])}
                      style={{width:"100%",background:"#fff",borderRadius:14,
                        border:"1px solid #eff3f4",boxShadow:"0 1px 4px rgba(0,0,0,.06)",
                        padding:"12px 14px",display:"flex",alignItems:"center",gap:12,
                        cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                      <div style={{width:40,height:40,borderRadius:12,background:"#d97706",
                        flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <Svg d={P.tool} size={18} color="#fff" sw={1.8}/>
                      </div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:14,fontWeight:700,color:"#0f1419",
                          whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                          {STAKEHOLDERS_FULL[sel.dittaId].nome}
                        </div>
                        <div style={{fontSize:12,color:"#536471",marginTop:1}}>
                          {STAKEHOLDERS_FULL[sel.dittaId].ruolo}
                        </div>
                      </div>
                      <Svg d={P.chevR} size={16} color="#adb5bd" sw={2}/>
                    </button>
                  </div>
                )}

                {/* C) Cittadini Custodian */}
                {custodians.length > 0 && (
                  <div>
                    <div style={{fontSize:10,fontWeight:700,color:"#d97706",
                      textTransform:"uppercase",letterSpacing:".5px",
                      marginBottom:4,paddingLeft:2}}>
                      Custodian del bene
                    </div>
                    <div style={{background:"#fff",borderRadius:14,overflow:"hidden",
                      border:"1px solid #eff3f4",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
                      {custodians.map((c,i) => {
                        const medals = ["🥇","🥈","🥉"];
                        return (
                          <button key={c.hash}
                            onClick={() => setShowProfile({
                              id:c.hash, tipo:"custodian",
                              nome:CUSTODIAN_NAMES[c.hash]||("Cittadino "+c.hash),
                              ruolo:"Custodian del bene",
                              ente:"Comunita BeneComune",
                              punti:c.pts, beneId:sel.id, beneName:sel.name,
                              medal:medals[i]||"·",
                            })}
                            style={{width:"100%",background:"none",border:"none",
                              borderBottom:i<custodians.length-1?"1px solid #f5f6f7":"none",
                              padding:"10px 14px",display:"flex",alignItems:"center",gap:12,
                              cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                            <div style={{width:40,height:40,borderRadius:12,
                              background:i===0?"#f59e0b22":i===1?"#9ca3af22":"#b4530922",
                              flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                              <span style={{fontSize:20}}>{medals[i]||"·"}</span>
                            </div>
                            <div style={{flex:1}}>
                              <div style={{fontSize:14,fontWeight:700,color:"#0f1419"}}>
                                {CUSTODIAN_NAMES[c.hash]||("Cittadino "+c.hash)}
                              </div>
                              <div style={{fontSize:12,color:"#536471"}}>{c.pts} punti</div>
                            </div>
                            <Svg d={P.chevR} size={16} color="#adb5bd" sw={2}/>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>



              {/* ── 5. SEGNALAZIONI FEED ── */}
              <div style={{margin:"10px 16px 0"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
                  marginBottom:8,paddingLeft:4}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#adb5bd",
                    textTransform:"uppercase",letterSpacing:".6px"}}>
                    Segnalazioni ({segs.length})
                  </div>
                  <button onClick={() => { setNuovaBenePresel(sel); setShowNuova(true); }}
                    style={{background:"none",border:"none",cursor:"pointer",
                      fontSize:12,fontWeight:700,color:typeColor,fontFamily:"inherit",
                      display:"flex",alignItems:"center",gap:4}}>
                    <Svg d={P.plus} size={13} color={typeColor} sw={2.5}/>
                    Aggiungi
                  </button>
                </div>

                {segs.length === 0 && (
                  <div style={{background:"#fff",borderRadius:16,padding:"28px 20px",
                    textAlign:"center",color:"#adb5bd",fontSize:13,
                    boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
                    Nessuna segnalazione ancora.<br/>
                    <span style={{fontSize:12}}>Sii il primo a monitorare questo bene.</span>
                  </div>
                )}

                {segs.map(s => {
                  const isOpen = expandedSeg === s.id;
                  const haConf = s.confermeDa.includes(USER_HASH);
                  const nConf = s.confermeDa.length;
                  const amCust = isCustodian(sel.id);
                  const tipoCol = (s.tipo==="pos"||s.risolto) ? "#16a34a" : "#dc2626";
                  return (
                    <div key={s.id} style={{
                      background:"#fff",borderRadius:16,marginBottom:8,
                      overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,.06)",
                      border:`1.5px solid ${isOpen?tipoCol:"transparent"}`,
                    }}>
                      <button onClick={() => setExpandedSeg(isOpen?null:s.id)}
                        style={{width:"100%",background:"none",border:"none",cursor:"pointer",
                          padding:"12px 14px",display:"flex",alignItems:"flex-start",
                          gap:10,fontFamily:"inherit",textAlign:"left"}}>
                        {/* tipo thumb icon */}
                        <div style={{
                          width:26,height:26,borderRadius:8,flexShrink:0,
                          background:(s.tipo==="pos"||s.risolto)?"#f0fdf4":"#fff5f5",
                          border:`1.5px solid ${(s.tipo==="pos"||s.risolto)?"#86efac":"#fca5a5"}`,
                          display:"flex",alignItems:"center",justifyContent:"center",
                          marginTop:1,
                        }}>
                          <Svg d={(s.tipo==="pos"||s.risolto)?P.thumbUp:P.thumbDown}
                            size={13} color={tipoCol} sw={2}/>
                        </div>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontSize:14,fontWeight:700,color:"#0f1419",
                            marginBottom:2,lineHeight:1.3}}>{s.label}</div>
                          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                            <span style={{fontSize:11,color:"#536471"}}>{s.autore}</span>
                            <span style={{fontSize:11,color:"#dee2e6"}}>{"·"}</span>
                            <span style={{fontSize:11,color:"#adb5bd"}}>{formatDate(s.data)}</span>
                            {nConf>0 && <>
                              <span style={{fontSize:11,color:"#dee2e6"}}>{"·"}</span>
                              <span style={{fontSize:11,color:"#536471"}}>{nConf} conferme</span>
                            </>}
                          </div>
                        </div>
                        <Svg d={isOpen?P.chevDown:P.chevR} size={16} color="#adb5bd" sw={2}/>
                      </button>

                      {isOpen && (
                        <div style={{borderTop:`1px solid ${tipoCol}22`,padding:"12px 14px 14px"}}>
                          <div style={{fontSize:13,color:"#212529",lineHeight:1.6,marginBottom:8}}>
                            {s.testo}
                          </div>
                          {s.foto && (
                            <div style={{borderRadius:10,overflow:"hidden",marginBottom:10}}>
                              <img src={s.foto} alt="" style={{width:"100%",maxHeight:180,objectFit:"cover",display:"block"}}/>
                            </div>
                          )}
                          <div style={{display:"flex",gap:8}}>
                            <button onClick={() => confermaSegnalazione(sel.id,s.id)} disabled={haConf}
                              style={{flex:1,padding:"8px 0",borderRadius:10,
                                border:`1.5px solid ${haConf?(s.tipo==="pos"||s.risolto?"#16a34a":"#dc2626"):"rgba(0,0,0,.1)"}`,
                                background:haConf?(s.tipo==="pos"||s.risolto?"#f0fdf4":"#fff5f5"):"#fff",
                                color:haConf?(s.tipo==="pos"||s.risolto?"#16a34a":"#dc2626"):"#212529",
                                fontSize:12,fontWeight:700,cursor:haConf?"default":"pointer",
                                fontFamily:"inherit",display:"flex",alignItems:"center",
                                justifyContent:"center",gap:4}}>
                              <Svg d={(s.tipo==="pos"||s.risolto)?P.thumbUp:P.thumbDown} size={13}
                                color={haConf?(s.tipo==="pos"||s.risolto?"#16a34a":"#dc2626"):"#212529"} sw={2}/>
                              {haConf?"Confermata":"Conferma"}
                            </button>
                            <button onClick={() => setReplyTarget(replyTarget===s.id?null:s.id)}
                              style={{flex:1,padding:"8px 0",borderRadius:10,
                                border:`1.5px solid ${replyTarget===s.id?"#212529":"rgba(0,0,0,.1)"}`,
                                background:replyTarget===s.id?"#212529":"#fff",
                                color:replyTarget===s.id?"#fff":"#212529",
                                fontSize:12,fontWeight:700,cursor:"pointer",
                                fontFamily:"inherit"}}>
                              Rispondi
                            </button>
                            {amCust && s.tipo==="neg" && !s.risolto && (
                              <button onClick={() => risolviSegnalazione(sel.id,s.id)}
                                style={{flex:1,padding:"8px 0",borderRadius:10,
                                  border:"1.5px solid #16a34a",background:"#f0fdf4",
                                  color:"#16a34a",fontSize:12,fontWeight:700,
                                  cursor:"pointer",fontFamily:"inherit"}}>
                                Risolto
                              </button>
                            )}
                          </div>
                          {replyTarget===s.id && (
                            <div style={{display:"flex",gap:8,marginTop:10,alignItems:"flex-end"}}>
                              <textarea value={replyText} onChange={e=>setReplyText(e.target.value)}
                                placeholder="Scrivi una risposta..." rows={2}
                                style={{flex:1,background:"#f5f6f7",border:"none",borderRadius:10,
                                  padding:"9px 12px",fontSize:13,fontFamily:"inherit",color:"#212529",
                                  outline:"none",resize:"none",boxSizing:"border-box"}}/>
                              <button onClick={()=>inviaRisposta(sel.id,s.id)}
                                disabled={replyText.trim().length<3}
                                style={{padding:"9px 14px",borderRadius:10,
                                  background:replyText.trim().length>=3?"#212529":"#dee2e6",
                                  color:"#fff",border:"none",cursor:replyText.trim().length>=3?"pointer":"not-allowed",
                                  fontFamily:"inherit",fontSize:13,fontWeight:700,flexShrink:0}}>
                                {"↑"}
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div style={{height:80}}/>

              {/* ProfileScreen overlay inside bene detail */}
              {showProfile && (
                <ProfileScreen profile={showProfile} onClose={() => setShowProfile(null)}/>
              )}
              {/* LavoriScreen overlay */}
              {showLavori && (
                <LavoriScreen maint={showLavori} bene={sel} onClose={() => setShowLavori(null)} onStakeholder={setShowProfile}/>
              )}
            </div>
          );
        })()}


        {/* ===================== ZONE TAB ===================== */}
        {mainTab === "zone" && !sel && (() => {
          return (
            <ZoneMapTab
              beni={beniConScore()}
              avatars={avatars}
              scoreColor={scoreColor}
              onBeneClick={(b) => setSel(b)}
              filtroZona={filtroZona}
              setFiltroZona={(zid) => {
                setFiltroZona(zid);
                setMainTab("beni");
              }}
            />
          );
        })()}

        {/* ===================== RESPONSABILI TAB ===================== */}
        {mainTab === "resp" && !sel && (() => {
          // Collect all custodians across all beni
          const allCustodians = Object.entries(CUSTODIAN_SEED).flatMap(([beneId, list]) =>
            list.map((c,i) => ({
              ...c, beneId:parseInt(beneId),
              beneName: BENI.find(b=>b.id===parseInt(beneId))?.name || "",
              rank:i, medal:["🥇","🥈","🥉"][i]||"·",
            }))
          );
          // Group custodians by hash (one person can be custodian of multiple beni)
          const custMap = {};
          allCustodians.forEach(c => {
            if (!custMap[c.hash]) custMap[c.hash] = {
              id:c.hash, tipo:"custodian",
              nome:CUSTODIAN_NAMES[c.hash]||("Cittadino "+c.hash),
              ruolo:"Cittadino Custodian",
              ente:"Comunita BeneComune",
              puntiTot: 0, beni:[],
              medal: c.medal,
            };
            custMap[c.hash].puntiTot += c.pts;
            custMap[c.hash].beni.push({id:c.beneId,nome:c.beneName,pts:c.pts,rank:c.rank});
          });
          const custodians = Object.values(custMap).sort((a,b)=>b.puntiTot-a.puntiTot);

          const SECTION = ({title,color,items,renderItem}) => (
            <div style={{margin:"10px 16px 0"}}>
              <div style={{fontSize:11,fontWeight:700,color:color,
                textTransform:"uppercase",letterSpacing:".6px",
                marginBottom:8,paddingLeft:4}}>
                {title}
              </div>
              <div style={{background:"#fff",borderRadius:16,overflow:"hidden",
                boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
                {items.map((item,i) => renderItem(item,i,items.length))}
              </div>
            </div>
          );

          return (
            <div style={{position:"absolute",inset:0,overflowY:"auto",background:"#f5f6f7"}}>
              {/* Header */}
              <div style={{background:"#fff",borderBottom:"1px solid #eff3f4",
                padding:"8px 16px 12px",flexShrink:0}}>
                <div style={{fontSize:17,fontWeight:700,color:"#0f1419"}}>Responsabili</div>
                <div style={{fontSize:12,color:"#536471"}}>
                  Uffici comunali, imprese e custodian dei beni
                </div>
              </div>

              {/* A) Responsabili Comunali */}
              <SECTION
                title="Responsabili comunali"
                color="#2563eb"
                items={Object.values(STAKEHOLDERS_FULL).filter(s=>s.tipo==="comunale")}
                renderItem={(s,i,tot) => (
                  <button key={s.id} onClick={() => setShowProfile({...s, punti:null, beni:null})}
                    style={{width:"100%",background:"none",border:"none",
                      borderBottom:i<tot-1?"1px solid #f5f6f7":"none",
                      padding:"12px 14px",display:"flex",alignItems:"center",gap:12,
                      cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                    <div style={{width:42,height:42,borderRadius:12,background:"#2563eb",
                      flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <Svg d={P.building} size={20} color="#fff" sw={1.8}/>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#0f1419",
                        whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                        {s.nome}
                      </div>
                      <div style={{fontSize:12,color:"#536471",marginTop:1}}>{s.ruolo}</div>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
                      <span style={{fontSize:10,fontWeight:700,color:"#2563eb",
                        background:"#eff6ff",borderRadius:20,padding:"2px 8px"}}>
                        {s.atti.length} atti
                      </span>
                      <Svg d={P.chevR} size={14} color="#adb5bd" sw={2}/>
                    </div>
                  </button>
                )}
              />

              {/* B) Aziende Private */}
              <SECTION
                title="Aziende Private"
                color="#d97706"
                items={Object.values(STAKEHOLDERS_FULL).filter(s=>s.tipo==="azienda")}
                renderItem={(s,i,tot) => (
                  <button key={s.id} onClick={() => setShowProfile({...s, punti:null, beni:null})}
                    style={{width:"100%",background:"none",border:"none",
                      borderBottom:i<tot-1?"1px solid #f5f6f7":"none",
                      padding:"12px 14px",display:"flex",alignItems:"center",gap:12,
                      cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                    <div style={{width:42,height:42,borderRadius:12,background:"#d97706",
                      flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <Svg d={P.tool} size={20} color="#fff" sw={1.8}/>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#0f1419",
                        whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                        {s.nome}
                      </div>
                      <div style={{fontSize:12,color:"#536471",marginTop:1}}>{s.ente}</div>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
                      <span style={{fontSize:10,fontWeight:700,color:"#d97706",
                        background:"#fffbeb",borderRadius:20,padding:"2px 8px"}}>
                        {s.atti.length} interventi
                      </span>
                      <Svg d={P.chevR} size={14} color="#adb5bd" sw={2}/>
                    </div>
                  </button>
                )}
              />

              {/* C) Custodian */}
              <SECTION
                title="Cittadini Custodian"
                color="#f59e0b"
                items={custodians}
                renderItem={(c,i,tot) => (
                  <button key={c.id}
                    onClick={() => setShowProfile({
                      ...c,
                      beneName: c.beni.map(b=>b.nome).join(", "),
                      beneId: c.beni[0]?.id,
                      punti: c.puntiTot,
                      // Pass full beni list for profile page
                      attiBeni: c.beni,
                    })}
                    style={{width:"100%",background:"none",border:"none",
                      borderBottom:i<tot-1?"1px solid #f5f6f7":"none",
                      padding:"12px 14px",display:"flex",alignItems:"center",gap:12,
                      cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                    <div style={{width:42,height:42,borderRadius:12,
                      background:i===0?"#f59e0b22":i===1?"#9ca3af22":"#b4530922",
                      flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <span style={{fontSize:22}}>{c.medal}</span>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#0f1419"}}>{c.nome}</div>
                      <div style={{fontSize:12,color:"#536471",marginTop:1}}>
                        {c.beni.length} {c.beni.length===1?"bene":"beni"} monitorati
                      </div>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
                      <span style={{fontSize:12,fontWeight:800,color:"#f59e0b"}}>
                        {c.puntiTot} pts
                      </span>
                      <Svg d={P.chevR} size={14} color="#adb5bd" sw={2}/>
                    </div>
                  </button>
                )}
              />

              <div style={{height:80}}/>
            </div>
          );
        })()}

      </div>{/* end tab content */}

      {/* ===================== TAB BAR ===================== */}
      <div style={{
        position:"absolute",bottom:20,left:"50%",transform:"translateX(-50%)",
        width:320,background:"#212529",borderRadius:50,
        display:"flex",padding:"10px 8px",zIndex:50,
        boxShadow:"0 8px 32px rgba(0,0,0,.22)",gap:0,
      }}>
        {[
          ["segn","Segnalazioni","feed"],
          ["beni","Beni","tree"],
        ].map(([k,l,ico]) => (
          <button key={k} onClick={() => setMainTab(k)} style={{
            flex:1,background:"none",border:"none",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 4px",
            fontFamily:"inherit",
          }}>
            <Svg d={P[ico]} size={20} color={mainTab===k?"#fff":"rgba(255,255,255,.4)"} sw={1.8}/>
            <span style={{fontSize:9,fontWeight:600,color:mainTab===k?"#fff":"rgba(255,255,255,.4)"}}>{l}</span>
          </button>
        ))}

        {/* center + button */}
        <button onClick={() => { setNuovaBenePresel(null); setShowNuova(true); }} style={{
          width:54,height:54,borderRadius:"50%",background:"#f59e0b",
          border:"3px solid #212529",display:"flex",alignItems:"center",
          justifyContent:"center",cursor:"pointer",flexShrink:0,margin:"0 2px",
          boxShadow:"0 4px 14px rgba(245,158,11,.5)",
        }}>
          <Svg d={P.plus} size={22} color="#fff" sw={2.5}/>
        </button>

        {[
          ["zone","Zone","map"],
          ["resp","Responsabili","user"],
        ].map(([k,l,ico]) => (
          <button key={k} onClick={() => setMainTab(k)} style={{
            flex:1,background:"none",border:"none",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 4px",
            fontFamily:"inherit",
          }}>
            <Svg d={P[ico]} size={20} color={mainTab===k?"#fff":"rgba(255,255,255,.4)"} sw={1.8}/>
            <span style={{fontSize:9,fontWeight:600,color:mainTab===k?"#fff":"rgba(255,255,255,.4)"}}>{l}</span>
          </button>
        ))}
      </div>

      {/* ---- NUOVA SEGNALAZIONE WIZARD ---- */}
      {showNuova && (
        <NuovaSegnalazioneWizard
          onClose={() => setShowNuova(false)}
          onSubmit={handleNuovaSegnalazione}
          segnalazioni={segnalazioni}
          benePresel={nuovaBenePresel}
          avatars={avatars}
        />
      )}

    </div>
  );
}
