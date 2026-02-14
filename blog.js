function filterPosts(category) {
            const allPosts = document.querySelectorAll('.blog-card');
            allPosts.forEach(post => {
                if (category === 'all') {
                    post.style.display = 'block';
                } else if (post.classList.contains(category)) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        }

 function subscribe() {
            const email = document.getElementById('email').value;
            if (email) {
                alert(`Thank you for subscribing with ${email}!`);
            } else {
                alert('Please enter a valid email address.');
            }
        }